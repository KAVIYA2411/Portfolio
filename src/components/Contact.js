import ContactImg from '../assets/contact.png';
export default function Contact () {

    const config = {
        email : 'kaviyasekar2411@gmail.com',
        phone: '+91 7550375771'
    }

    return<section id='contact' className='flex flex-col bg-primary px-3 py-28 text-black md:flex-row lg:pl-20 '>
        <div className='flex flex-col items-start mx-8'>
            
            <h1 className='text-4xl border-b-4  border-secondary mb-5 w-[140px] font-bold'>Contact</h1>
            <p className='pb-5'>If you want to discuss more in detail, please contact me</p>
            <p className='py-2 '><span className='font-bold'>Email :</span> <a href="mailto:kaviyasekar2411@gmail.com">{config.email}</a></p>
            <p className='py-2'><span className='font-bold'>Phone :</span> {config.phone}</p>
        </div>
        <div className='lg:relative lg:right-2px lg:bottom-0'>
            <img className='w-[300px]' src={ContactImg} />
        </div>
    </section>
}