import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
interface Props{
    id:number;
    image:string;
    title:string;
    textContent:string;
    dateTime:string;
}

const EventCard = ({id,image,title,textContent,dateTime}:Props) => {
    // @ts-ignore
    return (
        <div id="event-card">

            <article className="poster">
                <Image src={image} alt={`Event Card ${id}`} width={400} height={400} />
            </article>
            <aside className="title">
                {title}
            </aside>
            <p>{textContent}</p>
           <time className="datetime">
               <div>{dateTime}</div>
           </time>

        </div>
    )
}
export default EventCard
