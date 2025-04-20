import { Book } from '../types';

export const books: Book[] = [
  {
    id: '1',
    title: 'The African Dream',
    author: 'James Akoos',
    coverImage: 'https://images.pexels.com/photos/3747163/pexels-photo-3747163.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'An inspiring journey through the heart of Africa, exploring cultural heritage and modern challenges.',
    price: 24.99,
    category: 'non-fiction',
    featured: true,
    salesLink: '/buy/the-african-dream'
  },
  {
    id: '2',
    title: 'Whispers of the Savannah',
    author: 'Elizabeth Maina',
    coverImage: 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A captivating novel about love, loss, and redemption set against the backdrop of the African savannah.',
    price: 19.99,
    category: 'fiction',
    salesLink: '/buy/whispers-of-the-savannah'
  },
  {
    id: '3',
    title: 'Mathematics for Young Minds',
    author: 'Dr. Peter Okonkwo',
    coverImage: 'https://images.pexels.com/photos/4144100/pexels-photo-4144100.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'An interactive educational book designed to make mathematics accessible and fun for children aged 8-12.',
    price: 15.99,
    category: 'educational',
    salesLink: '/buy/mathematics-for-young-minds'
  },
  {
    id: '4',
    title: 'The Lion Cub\'s Journey',
    author: 'Sarah Ngugi',
    coverImage: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A heartwarming children\'s tale about courage, friendship, and the importance of family.',
    price: 12.99,
    category: 'children',
    salesLink: '/buy/the-lion-cubs-journey'
  },
  {
    id: '5',
    title: 'Entrepreneurship in Africa',
    author: 'David Akoos',
    coverImage: 'https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A comprehensive guide to building successful businesses in the African context, with real-world case studies and practical advice.',
    price: 29.99,
    category: 'non-fiction',
    featured: true,
    salesLink: '/buy/entrepreneurship-in-africa'
  },
  {
    id: '6',
    title: 'The Secret River',
    author: 'Michael Otieno',
    coverImage: 'https://images.pexels.com/photos/3697742/pexels-photo-3697742.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A thrilling adventure novel set along the Nile, where ancient mysteries and modern dangers collide.',
    price: 18.99,
    category: 'fiction',
    salesLink: '/buy/the-secret-river'
  },
  {
    id: '7',
    title: 'African Folktales',
    author: 'Grace Achieng',
    coverImage: 'https://images.pexels.com/photos/5417639/pexels-photo-5417639.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A collection of traditional African stories passed down through generations, beautifully illustrated and reimagined for modern readers.',
    price: 22.99,
    category: 'children',
    salesLink: '/buy/african-folktales'
  },
  {
    id: '8',
    title: 'History of East Africa',
    author: 'Prof. Thomas Mboya',
    coverImage: 'https://images.pexels.com/photos/2187601/pexels-photo-2187601.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'A comprehensive historical account of East Africa, from pre-colonial times to the present day.',
    price: 34.99,
    category: 'educational',
    salesLink: '/buy/history-of-east-africa'
  }
];