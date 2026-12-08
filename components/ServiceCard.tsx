
import Link from "next/link";
import { Card } from "@heroui/react";

interface Props {
  title: string;
  description: string;
  image: string;
  href: string;
}

export default function ServiceCard({
  title,
  description,
  image,
  href,
}: Props) {
  return (
    <Link href={href}>
      <Card className="w-[280px] gap-2 cursor-pointer hover:shadow-lg transition-shadow">
        <div className="bg-gray-100 p-4 h-80">
          <img
            alt={title}
            className="w-full h-full rounded-2xl object-cover"
            src={image}
          />
        </div>

        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>
            {description}
          </Card.Description>
        </Card.Header>
      </Card>
    </Link>
  );
}
