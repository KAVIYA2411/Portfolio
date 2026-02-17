import websiteImg1 from '../assets/forever.png';
import websiteImg2 from '../assets/Watch.png';
import websiteImg3 from '../assets/sps.png';

export default function Projects() {

    const config = {
        projects : [
            {
                image: websiteImg1,
                description: 'Built a modern, responsive e-commerce frontend with product pages, cart system, and login/register UI using React and Tailwind CSS.',
                link: 'https://forever-c9a7jgudf-kaviyas-projects-d5f6d2a6.vercel.app/'
            },
            {
                image: websiteImg2,
                description: 'Wrist Watch Ecommerce website like titan, Built with React',
                link: 'https://time-sky.vercel.app/'
            },
            {
                image: websiteImg3,
                description: 'Stone, Paper, Scissors. Game application build with JavaSript',
                link: 'https://rock-paper-scissor-zeta-two.vercel.app/'
            }
        ]
    }

    return <section id='projects' className="flex  flex-col py-20 px-5 justify-center bg-primary  text-black">
        <div className="w-full">
            <div className="flex flex-col px-10 py-5">
                <h1 className="text-4xl border-b-4 border-secondary mb-5 w-[150px] font-bold">Projects</h1>
                <p>These are some of my best projects. I have built these with React, MERN and vanilla CSS. Check them out.</p>
            </div>
        </div>
        <div className="w-full">
            <div className='flex flex-col md:flex-row px-10 gap-5'>
                {config.projects.map((project) => (
                     <div className='relative'>
                        <img className='h-[200px] w-[500px]' src={project.image}/>
                        <div className='project-desc'>
                            <p className='text-center px-5 py-5'>{project.description}</p>
                            <div className='flex justify-center'>
                                <a className='btn' target='_blank' href={project.link}>View Project</a>
                            </div>
                        </div>
                    </div>
                ))}
               
               
            </div>
        </div>
    </section>
}