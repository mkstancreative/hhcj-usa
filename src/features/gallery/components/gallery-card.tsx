'use client';
import { tiltCard } from '@/lib/animations';
import { generateRandomRotationNumber } from '@/lib/utils';
import { motion } from 'framer-motion';

type Props = {
  index: number;
  image: string;
};

export const GalleryCard = ({ index, image }: Props) => {
  const rotation = generateRandomRotationNumber();
  return (
    <motion.div
      key={index}
      variants={tiltCard}
      whileHover={{ scale: 1.02, rotateZ: 0 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer"
      style={{ transformOrigin: 'center' }}
    >
      <div
        className="relative overflow-hidden rounded-3xl shadow-2xl h-[400px]"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <img
          src={image}
          alt="Gallery image"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    </motion.div>
  );
};
