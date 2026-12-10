
import React from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const benefits = [
    {
      icon: '🎯',
      title: 'Tailored Strategies',
      description:
        'Every brand is unique. We create customized digital marketing strategies that match your goals and target audience.'
    },
    {
      icon: '💄',
      title: 'Beauty Industry Focus',
      description:
        'We understand the beauty industry and help brands build a strong, attractive, and consistent digital presence.'
    },
    {
      icon: '✨',
      title: 'Creativity & Innovation',
      description:
        'We combine creative ideas with digital expertise to develop engaging content and meaningful brand experiences.'
    },
    {
      icon: '🤝',
      title: 'Client-Focused Approach',
      description:
        'Your vision matters. We work closely with you to understand your needs and support your brand’s growth.'
    }
  ]

  return (
    <section className="testimonials">
      <div className="why-grid">
        {benefits.map((benefit, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
