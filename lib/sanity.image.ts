import createImageUrlBuilder from '@sanity/image-url'
import { config } from './config'

const builder = createImageUrlBuilder({
  projectId: config.projectId,
  dataset: config.dataset,
})

export const urlFor = (src: any) => builder.image(src)
