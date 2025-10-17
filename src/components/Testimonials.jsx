import { testimonials } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials = () => {
	return (
		<div className='mt-20 tracking-wide' id='testimonials'>
			<h2 className='text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20'>
				What People are saying
			</h2>
			<div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
				{testimonials.map((testimonial, index) => (
					<div key={index} className='w-full spx-4 py-2'>
						<div className='relative bg-neutral-900 rounded-md p-6 text-md border border-neutral-800 font-thin h-full flex flex-col justify-between'>
							<Quote className='absolute top-[-20px] right-5 w-10 h-10 text-orange-300' />
							<p>{testimonial.text}</p>
							<div className='flex mt-8 items-center'>
								<img
									className='w-12 h-12 mr-6 rounded-full border border-neutral-300'
									src={testimonial.image}
									alt=''
								/>
								<div>
									<h6>{testimonial.user}</h6>
									<span className='text-sm font-normal italic text-neutral-600'>
										{testimonial.company}
									</span>
								</div>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Testimonials;
