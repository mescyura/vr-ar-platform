import logo from '../assets/logo.png';
import { Menu, X } from 'lucide-react';
import { navItems } from '../constants';
import { useState } from 'react';

function Navbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const toggleMobileMenu = () => {
		setMobileMenuOpen(!mobileMenuOpen);
	};

	const closeMobileMenu = () => {
		setMobileMenuOpen(false);
	};

	return (
		<nav className='sticky top-0 z-50 py-3 backdrop-blur border-b border-neutral-700/80'>
			<div className='container mx-auto relative px-4 text-sm'>
				<div className='flex justify-between items-center'>
					<a href='./' className='flex items-center flex-shrink-0'>
						<img src={logo} alt='logo' className='h-10 w-10 mr-2' />
						<span className='text-xl tracking-tight'>VR/AR Platform</span>
					</a>
					<ul className='hidden lg:flex ml-14 space-x-12'>
						{navItems.map(item => (
							<li key={item.label}>
								<a
									href={item.href}
									className='text-neutral-400 hover:text-white transition-colors duration-300'
								>
									{item.label}
								</a>
							</li>
						))}
					</ul>
					<div className='hidden lg:flex items-center justify-center space-x-6'>
						<a
							href='#'
							className='p-2 outline rounded-md hover:bg-neutral-800 transition-colors duration-300'
						>
							Sign in
						</a>
						<a
							href='#'
							className='p-2 rounded-md bg-gradient-to-r from-orange-500 to-orange-800 hover:from-orange-600 hover:to-orange-900 transition-colors duration-300'
						>
							Create an account
						</a>
					</div>
					<div className='lg:hidden md:flex flex-col justify-end'>
						<button
							onClick={toggleMobileMenu}
							className='p-2 rounded-md hover:bg-neutral-800 transition-colors duration-300'
						>
							{mobileMenuOpen ? (
								<X className='h-5 w-5' />
							) : (
								<Menu className='h-5 w-5' />
							)}
						</button>
					</div>
					{mobileMenuOpen && (
						<div className='absolute top-full left-0 w-full bg-neutral-900'>
							<ul className='flex flex-col space-y-2 m-4'>
								{navItems.map(item => (
									<li key={item.label}>
										<a
											href={item.href}
											onClick={closeMobileMenu}
											className='text-neutral-400 hover:text-white transition-colors duration-300'
										>
											{item.label}
										</a>
									</li>
								))}
							</ul>
							<div className='lg:hidden flex flex-col space-y-2 m-4 w-fit'>
								<a
									href='#'
									onClick={closeMobileMenu}
									className='p-2 outline rounded-md hover:bg-neutral-800 transition-colors duration-300'
								>
									Sign in
								</a>
								<a
									href='#'
									onClick={closeMobileMenu}
									className='p-2 rounded-md bg-gradient-to-r from-orange-500 to-orange-800 hover:from-orange-600 hover:to-orange-900 transition-colors duration-300'
								>
									Create an account
								</a>
							</div>
						</div>
					)}
				</div>
			</div>
		</nav>
	);
}

export default Navbar;
