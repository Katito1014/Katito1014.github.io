import Link from "next/link";
import {profile as p} from "./data/profile";
import {Theme} from "./theme";
import "./globals.css";
export const metadata={title:p.name+" — "+p.role,description:p.intro};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body>
 <script dangerouslySetInnerHTML={{__html:'try{document.documentElement.dataset.theme=localStorage.theme||""}catch{}'}}/>
 <header className="flex items-center justify-between">
 <Link href="/" className="brand">{p.name}</Link>
 <nav className="flex items-center"><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/cv/">CV ↗</Link><Theme/></nav>
 </header>
 <main>{children}</main>
 <footer className="flex flex-wrap justify-between gap-5"><span>© {p.name}</span>
 <div className="flex gap-6">{Object.entries(p.contacts).map(([name,url])=>url?<a key={name} href={name==="Email"?"mailto:"+url:url}>{name} ↗</a>:<span key={name} title="Contact details unavailable">{name}</span>)}</div></footer>
 </body></html>
}
