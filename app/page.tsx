'use client';
import React from 'react';
import SideRays from '@/components/SideRays';
import './globals.css';
import EventCard from '@/components/EventCard';
import {EVENTS} from '@/lib/data'
import Link from "next/link";

const Page = () => {
    return (
        <section className="relative flex min-h-150 w-full flex-col items-center justify-center overflow-hidden py-20">

            <div className="absolute inset-0 z-0 ">
                <SideRays
                    speed={2.5}
                    rayColor1="#EAB308"
                    rayColor2="#96c8ff"
                    intensity={2}
                    spread={2}
                    origin="top-right"
                    tilt={0}
                    saturation={1.5}
                    blend={0.75}
                    falloff={1.6}
                    opacity={1}
                />
            </div>

            <div className="relative z-10 flex max-w-4xl flex-col items-center justify-center gap-6 px-5 text-center sm:px-10">

                <h1 className="leading-tight">
                    The Hub for Every Dev Event You Can't Miss
                </h1>

                <p className="text-light-100 max-w-2xl text-lg font-light sm:text-xl">
                    Hackathons, Meetups, and Conferences. All in one place.
                </p>

                <div className="mt-4">
                    <button id="explore-btn">
                        <a href="#events">Explore Events</a>
                    </button>
                </div>

            </div>

        <div className="max-w-7xl w-full px-10 mx-auto relative z-10 ">
         <h3 className="text-accent "> Events</h3>
            <main className="events">
                {EVENTS.map((event) => (
                    <Link href={`/event/${event.id}`} key={event.id}>
                    <EventCard {...event} />
                    </Link>
                ))}
            </main>
            </div>

        </section>
    );
};

export default Page;