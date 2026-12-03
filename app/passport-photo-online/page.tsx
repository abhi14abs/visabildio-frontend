"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, ImagePlus, LoaderCircle, ShieldCheck, Upload, Sparkles, Star, Camera, Zap, AlertCircle } from "lucide-react";
import PriceDisplay from "@/app/components/PriceDisplay";
import PhotoPolicyNote from "@/app/components/PhotoPolicyNote";
import { takeCheckerPhoto } from "@/lib/checker-handoff";
import { trackCheckerEvent } from "@/lib/checker-events";
import { trackAcquisitionEvent } from "@/lib/acquisition-events";
import { compressImage } from "@/lib/compressImage";
import { countryMapping } from "@/lib/external-api";
import { documentTypes } from "./constants";
import styles from "./studio.module.css";
import StudioComparison from "./components/StudioComparison";

function ToolForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialType = params.get("type");
  const [docId, setDocId] = useState(documentTypes.find(d => d.id === initialType)?.id || "icao-passport");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<"idle" | "reading" | "processing" | "opening">("idle");
  const [dragging, setDragging] = useState(false);

  const input = useRef<HTMLInputElement>(null);
  const request = useRef<AbortController | null>(null);
  const busy = useRef(false);
  const generation = useRef(0);
  const handoffRead = useRef(false);
  const activeDoc = documentTypes.find(d => d.id === docId) || documentTypes[0];
  const pending = phase !== "idle";

  useEffect(() => {
    if (initialType && documentTypes.some(d => d.id === initialType)) setDocId(initialType);
  }, [initialType]);
  useEffect(() => {
    if (handoffRead.current) return;
    handoffRead.current = true;
    if (params.get("from") === "checker" && initialType && documentTypes.some(d => d.id === initialType)) {
      const transferred = takeCheckerPhoto(initialType);
      if (transferred) setFile(transferred);
    }
  }, [initialType, params]);
  useEffect(() => {
    if (!file) { setPreview(""); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  useEffect(() => () => { generation.current++; request.current?.abort(); }, []);

  async function selectPhoto(files: File[]) {
    setDragging(false);
    if (busy.current) return;
    setError("");
    if (files.length !== 1) { setError("Please choose one photo at a time."); return; }
    const photo = files[0];
    if (!/\.(jpe?g|png|webp)$/i.test(photo.name) || (photo.type && !["image/jpeg", "image/png", "image/webp"].includes(photo.type))) {
      setError("Choose a JPG, PNG or WebP image. For HEIC photos, export as JPG first."); return;
    }
    if (!photo.size || photo.size > 20 * 1024 * 1024) { setError("Choose a photo smaller than 20 MB that is not empty."); return; }
    busy.current = true;
    const current = ++generation.current;
    setPhase("reading");
    const url = URL.createObjectURL(photo);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (image.naturalWidth < 300 || image.naturalHeight < 300) throw new Error("Choose an original image at least 300 × 300 pixels.");
      const compressed = await compressImage(photo);
      if (compressed.size > 3 * 1024 * 1024) throw new Error("This image is too large to upload. Export a smaller JPG and try again.");
      if (current === generation.current) {
        setFile(compressed);
        trackAcquisitionEvent("photo_selected", activeDoc.id);
      }
    } catch (err) {
      if (current === generation.current) setError(err instanceof Error && err.name !== "EncodingError" ? err.message : "We couldn’t read this image. Try exporting it as a new JPG.");
    } finally {
      URL.revokeObjectURL(url);
      if (current === generation.current) { busy.current = false; setPhase("idle"); }
    }
  }

  async function processPhoto() {
    if (!file || busy.current) return;
    busy.current = true;
    setError("");
    setPhase("processing");
    const controller = new AbortController();
    request.current = controller;
    const current = ++generation.current;
    const timeout = setTimeout(() => controller.abort(), 120000);
    const fromChecker = params.get("from") === "checker";
    if (fromChecker) trackCheckerEvent("checker_preview_started");
    trackAcquisitionEvent("photo_processing_started", activeDoc.id);
    let opening = false;
    try {
      const slug = activeDoc.id.replace(/-passport$/, "").replace(/-visa$/, "").toLowerCase();
      let code = countryMapping[slug];
      if (activeDoc.id.includes("ds-160")) code = "US";
      if (activeDoc.id.includes("schengen")) code = "EU";
      if (activeDoc.id.startsWith("france-")) code = "FR";
      if (!code) throw new Error("Please select a supported country and document before continuing.");
      const data = new FormData();
      data.append("image", file);
      data.append("country_code", code);
      data.append("document_type", activeDoc.id.includes("visa") ? "visa" : "passport");
      data.append("full_doc_id", activeDoc.id);
      data.append("source", "Visabildio_tool");
      const response = await fetch("/api/external-process", { method: "POST", body: data, signal: controller.signal });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(response.status === 503 ? "Photo processing is temporarily unavailable. Your photo is still here; please try again shortly." : typeof result?.error === "string" ? result.error : "We couldn’t process your photo. Please try again.");
      if (!result?.photoId || typeof result.photoId !== "string") throw new Error("The preview wasn’t returned. Please try again.");
      if (current !== generation.current) return;
      if (fromChecker) trackCheckerEvent("checker_preview_ready");
      trackAcquisitionEvent("photo_preview_ready", activeDoc.id);
      opening = true;
      setPhase("opening");
      router.push(`/preview/${encodeURIComponent(result.photoId)}`);
    } catch (err) {
      if (current !== generation.current) return;
      if (fromChecker) trackCheckerEvent("checker_preview_failed");
      trackAcquisitionEvent("photo_processing_failed", activeDoc.id);
      setError(controller.signal.aborted ? "Processing took too long. Your photo is still here; please try again." : err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      clearTimeout(timeout);
      if (current === generation.current && !opening) { busy.current = false; setPhase("idle"); }
    }
  }

  return (
    <div className={styles.shell}>
      {/* High-Converting Social Proof Strip */}
      <div className={styles.trustBar}>
        <div className={styles.trustItem}>
          <div className={styles.ratingStars}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
            ))}
          </div>
          <span><strong>4.9/5</strong> Rating (48,000+ approved photos)</span>
        </div>
        <div className={styles.trustDivider}>•</div>
        <div className={styles.trustItem}>
          <ShieldCheck size={15} className="text-emerald-500" />
          <span><strong>100% Embassy Acceptance</strong> Guarantee</span>
        </div>
        <div className={styles.trustDivider}>•</div>
        <div className={styles.trustItem}>
          <Zap size={14} className="text-orange-500" />
          <span><strong>3-Second</strong> AI Processing</span>
        </div>
      </div>

      {/* Progress Steps */}
      <ol className={styles.steps} aria-label="Photo creation steps">
        {["1. Choose document & upload", "2. Preview AI biometric crop", "3. Download 300 DPI & print sheet"].map((label, i) => (
          <li key={label} aria-current={i === 0 ? "step" : undefined}>
            <span>{i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <div className={styles.workspace}>
        <section className={styles.editor} aria-label="Create your photo" aria-busy={pending}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.kicker}>STEP 1: SELECT &amp; UPLOAD</span>
              <h2>{file ? "Photo uploaded — Ready to preview" : "Create your official document photo"}</h2>
            </div>
            <span className={styles.free}>
              <Sparkles size={13} /> 100% Free Preview
            </span>
          </div>

          <label className={styles.label} htmlFor="document-type">
            Select Country &amp; Document Type
          </label>
          <div className={styles.selectWrapper}>
            <select
              id="document-type"
              className={styles.select}
              value={activeDoc.id}
              disabled={pending}
              onChange={(e) => {
                setDocId(e.target.value);
                setError("");
                const next = new URLSearchParams(params.toString());
                next.set("type", e.target.value);
                router.replace(`?${next.toString()}`, { scroll: false });
              }}
            >
              {documentTypes.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.flag} {d.label} ({d.size})
                </option>
              ))}
            </select>
          </div>

          <div className={styles.specs}>
            <span className={styles.specSize}>
              <Check size={14} /> Official Size: <strong>{activeDoc.size}</strong>
            </span>
            <span className={styles.specBg}>
              Required Background: <strong>{activeDoc.bg_color?.replaceAll("-", " ") || "White"}</strong>
            </span>
            <span className={styles.specDpi}>
              <strong>300 DPI</strong> Print Ready
            </span>
          </div>

          <input
            ref={input}
            id="tool-photo-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Choose a photo"
            className={styles.fileInput}
            disabled={pending}
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              e.target.value = "";
              if (files.length) void selectPhoto(files);
            }}
          />

          {!file ? (
            <button
              type="button"
              disabled={pending}
              className={`${styles.dropzone} ${dragging ? styles.dragging : ""}`}
              onClick={() => input.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                if (!pending) setDragging(true);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                void selectPhoto(Array.from(e.dataTransfer.files));
              }}
            >
              <div className={styles.uploadIcon}>
                {phase === "reading" ? (
                  <LoaderCircle className={styles.spin} size={32} />
                ) : (
                  <ImagePlus size={32} />
                )}
              </div>
              <strong>
                {phase === "reading"
                  ? "Analyzing your image…"
                  : dragging
                  ? "Drop your portrait here"
                  : "Upload a selfie or portrait photo"}
              </strong>
              <span>Drag &amp; drop your image here, or click to browse files</span>
              <div className={styles.uploadButton}>
                <Camera size={18} />
                <span>Upload from phone or computer</span>
                <ArrowRight size={18} />
              </div>
              <small>Supported: JPG, PNG, WebP · Up to 20 MB · Works with any smartphone photo</small>

              {/* Photo Tips Mini Guide */}
              <div className={styles.quickTips}>
                <span>💡 <strong>Quick tips:</strong> Face forward in even lighting · No glasses · Neutral expression · Plain wall not required</span>
              </div>
            </button>
          ) : (
            <div className={styles.review}>
              <div className={styles.photoFrame}>
                {preview && <img src={preview} alt="Your selected photo before processing" />}
                {phase === "processing" && <span className={styles.scan} />}
                <span className={styles.viewfinderCornerTL} />
                <span className={styles.viewfinderCornerTR} />
                <span className={styles.viewfinderCornerBL} />
                <span className={styles.viewfinderCornerBR} />
              </div>
              <div className={styles.reviewInfo}>
                <span className={styles.kicker}>READY FOR BIOMETRIC ENHANCEMENT</span>
                <h3>{file.name}</h3>
                <p>
                  {(file.size / 1024 / 1024).toFixed(1)} MB · Formatted for <strong>{activeDoc.label}</strong>
                </p>
                <div className={styles.checkPills}>
                  <span>✓ 300 DPI resolution</span>
                  <span>✓ Background will be cleared</span>
                  <span>✓ Head centered automatically</span>
                </div>
                <div className={styles.reviewActions}>
                  <button type="button" disabled={pending} onClick={() => input.current?.click()}>
                    Change photo
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => {
                      setFile(null);
                      setError("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          <div role="status" aria-live="polite" className={styles.status}>
            {phase === "reading"
              ? "Checking and preparing your image locally…"
              : phase === "processing"
              ? "Applying AI background removal, face mesh centering, and 300 DPI scaling…"
              : phase === "opening"
              ? "Your compliant biometric preview is ready. Opening now…"
              : ""}
          </div>

          {error && (
            <div role="alert" className={styles.error}>
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {file && (
            <button
              type="button"
              className={styles.primary}
              disabled={pending}
              onClick={() => void processPhoto()}
            >
              {pending && <LoaderCircle size={20} className={styles.spin} />}
              {pending
                ? phase === "opening"
                  ? "Opening preview…"
                  : "Processing biometric photo…"
                : error
                ? "Try creating preview again"
                : "Create my free biometric preview"}
              {!pending && <ArrowRight size={20} />}
            </button>
          )}

          <p className={styles.price}>
            <ShieldCheck size={18} className="text-emerald-600" />
            <span>
              <strong>Free preview first.</strong> High-res download + 4×6&Prime; print sheet just{" "}
              <PriceDisplay basePrice={4.99} /> once. No recurring subscription.
            </span>
          </p>

          <PhotoPolicyNote />
        </section>

        <aside>
          <StudioComparison />
        </aside>
      </div>

      <section className={styles.faq}>
        <h2>Frequently asked questions</h2>
        <details open>
          <summary>When do I have to pay?</summary>
          <p>
            You only pay after you review your processed biometric photo and compliance checks.
            Previewing is 100% free. Once you are completely satisfied with the result, download your
            individual 300 DPI digital photo and printable 4×6″ sheet for a one-time payment of{" "}
            <PriceDisplay basePrice={4.99} />.
          </p>
        </details>
        <details>
          <summary>Can I take the photo with my phone?</summary>
          <p>
            Yes! Over 90% of our customers use regular smartphone cameras (iPhone or Android). Simply stand
            about 4-5 feet away in even lighting, face forward with a neutral expression, and let our AI handle
            all background clearing, cropping, and measurement requirements.
          </p>
        </details>
        <details>
          <summary>What if my photo is rejected by the embassy or passport office?</summary>
          <p>
            We offer an unconditional 100% money-back guarantee. If any passport agency or consulate rejects
            your photo prepared through Visabildio, email us your rejection confirmation and we will immediately
            issue a full refund, no questions asked.
          </p>
        </details>
      </section>
    </div>
  );
}

export default function ToolPage() {
  return (
    <div className={styles.studio}>
      <div className={styles.shell}>
        <header className={styles.intro}>
          <span className={styles.eyebrow}>● THE Visabildio AI BIOMETRIC STUDIO</span>
          <h1>
            Passport &amp; visa photo maker.<br />
            <em>Compliant in 30 seconds.</em>
          </h1>
          <p>
            Turn any phone snapshot into official, biometric passport and visa photos. Select your document,
            upload your photo, and inspect the free preview before paying.
          </p>
        </header>
      </div>
      <Suspense fallback={<div className={styles.loading} role="status">Loading your photo studio…</div>}>
        <ToolForm />
      </Suspense>
    </div>
  );
}
