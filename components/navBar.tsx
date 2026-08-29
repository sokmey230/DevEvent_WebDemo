import React from 'react';
import Image from "next/image";
import Link from "next/link";

const NavBar = () => {
    const NavBarList: string[] = ["Home", "About", "Event", "Create Event"];

    return (
        <header>
            <nav>
                <div className="logo">
                    <Image src="/icons/logo.png" alt="logo" width={30} height={30} />
                    <p>DevEvent</p>
                </div>
                <ul className="text-primary-foreground">
                    {NavBarList.map((item) => {
                        const path = item === "Home"
                            ? "/"
                            : `/${item.toLowerCase().replace(" ", "-")}`;

                        return (
                            <li key={item}>
                                <Link href={path}>
                                    {item}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}

export default NavBar;