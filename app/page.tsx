import Image from "next/image";
import Link from "next/link";
import {projects} from "./data/projects";
import {profile} from "./data/profile";
import {Tags,Background} from "./components";

function Card({index}:{index:number}){
 const project=projects[index];
 const figure = project.thumbnail ?? project.figures?.[0];
 return <Link href={"/work/"+project.slug+"/"} className="card featured">
 {figure && (
   <div className="architecture-preview">
     <Image src={figure.src} width={figure.width} height={figure.height}
       alt={figure.alt} unoptimized />
   </div>
 )}
 <div className="copy">
 {index===0&&<div className="label">Featured Project</div>}
 {index===1&&<div className="label">ETRI Collaboration</div>}
 <h3>{project.title}</h3>
 <p>{project.summary}</p>
 <Tags items={project.tags}/>
 <strong>View project <span>↗</span></strong>
 </div></Link>
}
export default function Home(){
 return <>
 <section className="hero">
 <div><div className="label flex items-center gap-3"><i/>{profile.role}</div>
 <div className="hero-name">
   <h1>{profile.name}</h1>
   <Image src="/hyunseop-woo.jpg" width={906} height={1069} alt="" unoptimized loading="eager" />
 </div>
 <p>{profile.intro}</p>
 <p className="mt-4">{profile.researchFocus}</p>
 <div className="actions flex items-center gap-7"><a href="#work">View work <span>↓</span></a><Link href="/cv/">View CV ↗</Link></div></div>
 </section>
 <section id="work"><h2>Selected Work</h2>
 <div className="grid gap-6">{projects.map((project,index)=><Card key={project.slug} index={index}/>)}</div>
 </section>
 <Background/>
 </>
}
