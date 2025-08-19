import { groq } from 'next-sanity'

export const settingsQuery = groq`*[_type == "settings"][0]{ title, description, ogImage, socials[] }`
export const navQuery = groq`*[_type == "navigation"][0]{ items[]{title, href} }`
export const homeQuery = groq`*[_type == "home"][0]{ hero{title, subtitle, image}, sections[]{ _key, title, body, image } }`
export const aboutQuery = groq`*[_type == "about"][0]{ title, body, portrait }`
export const galleryQuery = groq`*[_type == "galleryItem"] | order(order asc){ _id, title, image, caption, order }`
export const videoQuery = groq`*[_type == "videoItem"] | order(order asc){ _id, title, provider, url, file, order }`
