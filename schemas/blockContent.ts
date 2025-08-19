import { defineType } from 'sanity'

export default defineType({
  name: 'blockContent',
  title: 'Текст',
  type: 'array',
  of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }],
})
