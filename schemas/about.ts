import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'about',
  title: 'О себе',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Заголовок' }),
    defineField({ name: 'body', type: 'blockContent', title: 'Текст' }),
    defineField({ name: 'portrait', type: 'image', title: 'Портрет', options: { hotspot: true } }),
  ],
})
