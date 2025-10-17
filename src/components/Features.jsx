import { features } from '../constants';

const Features = () => {
	return (
		<div className='relative mt-20 border-b border-neutral-800 min-h-[800px]' id='features'>
			<div className='text-center'>
				<span className='bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase'>
					Feature
				</span>
				<h2 className='text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide'>
					Easily build{' '}
					<span className='bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text'>
						your code
					</span>
				</h2>
			</div>
			<div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10 lg:mt-20'>
				{features.map((feature, index) => (
					<div key={index} className='w-full'>
						<div className='flex border border-neutral-800 rounded-md h-full p-5'>
							<div className='flex mr-6 h-10 w-10 p-2 bg-neutral-900 text-orange-700 justify-center items-center rounded-full'>
								{feature.icon}
							</div>
							<div>
								<h5 className='mt-1 mb-6 text-xl'>{feature.text}</h5>
								<p className='text-md text-neutral-500'>
									{feature.description}
								</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Features;
