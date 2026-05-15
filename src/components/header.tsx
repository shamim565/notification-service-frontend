import {Link} from '@tanstack/react-router'

const activeProps = {
  style: {
    color: 'hsl(142.1 70.6% 45.3%)',
  },
}

const className = 'font-bold text-muted-foreground mx-1'

export const Header = () => (
  <div className='p-4'>
    <h1 className='text-center mb-1 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-800'>
      TanStack Router
    </h1>
    <ul className='flex flex-wrap gap-1 justify-center'>
      <li>
        <Link className={className} to='/' activeProps={activeProps}>
          Home
        </Link>
      </li>
      <li>
        <Link className={className} to='/' activeProps={activeProps}>
          {({isActive}) => <>Profile {isActive && '~'}</>}
        </Link>
      </li>
      <li>
        <Link className={className} to='/about' activeProps={activeProps}>
          Pokemons
        </Link>
      </li>
      <li>
        <Link className={className} to='/' activeProps={activeProps}>
          Search
        </Link>
      </li>
      <li>
        <Link className={className} to='/login' activeProps={activeProps}>
          Login
        </Link>
      </li>
      <li>
        <Link className={className} to='/dashboard' activeProps={activeProps}>
          Dashboard
        </Link>
      </li>
      <li>
        <Link className={className} to='/' activeProps={activeProps}>
          First level
        </Link>
      </li>
      <li>
        <Link className={className} to='/' activeProps={activeProps}>
          Layouts
        </Link>
      </li>
    </ul>
  </div>
)
