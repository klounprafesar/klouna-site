import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'videoItem',
  title: 'Видео',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Название' }),
    defineField({ name: 'provider', type: 'string', title: 'Провайдер', options: { list: ['youtube','vimeo','file'] } }),
    defineField({ name: 'url', type: 'url', title: 'URL (YouTube/Vimeo)' }),
    defineField({ name: 'file', type: 'file', title: 'Файл (если provider=file)' }),
    defineField({ name: 'order', type: 'number', title: 'Порядок' }),
  ],
})
