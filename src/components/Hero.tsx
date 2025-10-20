import Logo from './../assets/logo.png'
import BuildingIllustration from './../assets/building_illustration.png'

const Hero = () => {
  
  const navigation = [
  {
    id: 1,
    title: 'Home',
  },
  {
    id: 2,
    title: 'Services',
  },
  {
    id: 3,
    title: 'Find a Team',
  },
  {
    id: 4,
    title: 'About Us',
  },
  {
    id: 5,
    title: 'Articles',
  },
  {
    id: 6,
    title: 'Portifolio',
  },
  {
    id: 7,
    title: 'Contact Us',
  }
]

  return (
    <section className='h-screen bg-linear-150 from-clean-gray to-gray to-42% relative'>
      <div className='max-w-7xl mx-auto '>
        <div className='py-10 flex gap-x-12 justify-between'>
          <div>
            <img src={Logo} alt='Logo General Project'/>
          </div>
          <div>
            <nav className='flex gap-28'>
              <ul className='flex gap-16'>
                {navigation
                  .slice(0, 4)
                  .map(li => (
                  <li key={li.id} className='text-gray-font text-lg font-medium hover:text-zinc-50 hover:cursor-pointer'>
                    {li.title}
                  </li>
                ))}
              </ul>
              <ul className='flex gap-16'>
                {navigation
                  .slice(4)
                  .map(li => (
                  <li key={li.id} className='text-gray-font  text-lg font-medium hover:text-zinc-50 hover:cursor-pointer'>
                    {li.title}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className='w-[50%] flex flex-col items-start gap-y-8'>
          <h1 className='text-[64px] text-white'>We Provide Archtectural design and Contruction</h1>
          <p className='text-xl font-medium text-gray-font'>More than 100 building and housing projects that we have built. The building owner chose us over other contractors in Jakarta,because our work is different</p>
          <button className='bg-gradient-to-br from-clean-blue to-blue text-white font-semibold text-base px-12 py-5 cursor-pointer transition hover:scale-110'>Discover More</button>
        </div>
      </div>
      <div className='absolute bottom-0 right-0'>
        <img 
          src={BuildingIllustration} 
          alt='Build Illustration White'
          className='h-[85dvh]'
          />
      </div>
    </section>
  )
}

export default Hero
