export const SITE_URL = "https://visabildio.de";
export const SITE_NAME = "visabildio.de";
export const privatePath = /^\/(?:api|admin|dashboard|login|signup|cloudinary-gallery|preview|expert-edit)(?:\/|$)|^\/(?:fr|de)\/preview(?:\/|$)/;
export const isPrivatePath = (pathname: string) => privatePath.test(pathname);
