import { ClubCard } from '@/app/components/ClubCard';

const clubs = [
  {
    id: 1,
    name: 'Photography Club',
    category: 'Arts & Media',
    description: 'Capture moments and explore the art of photography with fellow enthusiasts.',
  },
  {
    id: 2,
    name: 'Chess Society',
    category: 'Games & Strategy',
    description: 'Sharpen your strategic thinking through friendly matches and tournaments.',
  },
  {
    id: 3,
    name: 'Hiking Adventures',
    category: 'Outdoors & Nature',
    description: 'Explore beautiful trails and connect with nature every weekend.',
  },
  {
    id: 4,
    name: 'Book Club',
    category: 'Literature',
    description: 'Dive into great books and share perspectives with passionate readers.',
  },
  {
    id: 5,
    name: 'Coding Collective',
    category: 'Technology',
    description: 'Build projects, learn new frameworks, and collaborate on code together.',
  },
  {
    id: 6,
    name: 'Yoga & Wellness',
    category: 'Health & Fitness',
    description: 'Find balance and improve flexibility through guided yoga sessions.',
  },
  {
    id: 7,
    name: 'Film Appreciation',
    category: 'Arts & Media',
    description: 'Watch and discuss classic and contemporary films with fellow cinephiles.',
  },
  {
    id: 8,
    name: 'Cooking Club',
    category: 'Food & Culinary',
    description: 'Discover new recipes and cook delicious meals in a fun group setting.',
  },
  {
    id: 9,
    name: 'Music Jam Sessions',
    category: 'Music',
    description: 'Play instruments, share songs, and create music with talented musicians.',
  },
];

export default function DiscoverPage() {
  return (
    <div className='min-h-screen bg-zinc-50 dark:bg-black'>
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <div className='mb-8'>
          <h1 className='text-3xl font-semibold text-zinc-950 dark:text-zinc-50 mb-2'>
            Discover Clubs
          </h1>
          <p className='text-lg text-zinc-600 dark:text-zinc-400'>
            Find and join clubs that match your interests
          </p>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {clubs.map((club) => (
            <ClubCard
              key={club.id}
              name={club.name}
              category={club.category}
              description={club.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
