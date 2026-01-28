import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ClubCardProps {
  name: string;
  category: string;
  description: string;
  image?: string;
}

export function ClubCard({ name, category, description, image }: ClubCardProps) {
  return (
    <Card className='overflow-hidden transition-all hover:shadow-lg'>
      <div className='aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-800 relative'>
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className='object-cover'
          />
        ) : (
          <div className='w-full h-full flex items-center justify-center'>
            <span className='text-4xl text-zinc-300 dark:text-zinc-600'>
              {name.charAt(0)}
            </span>
          </div>
        )}
      </div>
      <CardHeader className='pb-3'>
        <CardTitle className='text-lg'>{name}</CardTitle>
        <CardDescription className='text-sm'>{category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className='text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2'>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
