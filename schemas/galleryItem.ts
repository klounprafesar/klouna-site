import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'galleryItem',
  title: 'Элемент галереи',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Название', validation: Rule => Rule.required() }),
    defineField({ name: 'image', type: 'image', title: 'Изображение', options: { hotspot: true }, validation: Rule => Rule.required() }),
    defineField({ name: 'caption', type: 'string', title: 'Подпись' }),
    defineField({ name: 'order', type: 'number', title: 'Порядок' }),
  ],
})
