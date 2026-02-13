import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const formRef = useRef()
  const [isSending, setIsSending] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setIsSending(true)

    // Debug: Log the form data being sent
    const formData = new FormData(formRef.current)
    console.log('Form fields being submitted:')
    for (let pair of formData.entries()) {
      console.log(pair[0] + ': ' + pair[1])
    }

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then((response) => {
      console.log('Success:', response)
      alert('✅ Message sent successfully!\n\nThank you for reaching out. I\'ll get back to you as soon as possible.')
      formRef.current.reset()
      setIsSending(false)
    })
    .catch((error) => {
      console.error('Full EmailJS Error:', error)
      console.error('Error status:', error.status)
      console.error('Error text:', error.text)
      
      alert(`❌ Error ${error.status || 'Unknown'}: ${error.text || 'Template parameter mismatch'}\n\nCheck console for details.`)
      setIsSending(false)
    })
  }
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="space-y-6 w-full max-w-md p-8 rounded-lg border border-slate-100/20"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Contact Me
        </h2>
        <div>
          <label className="block text-white mb-2">Your Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full bg-black border border-slate-100 rounded-md px-4 py-2 text-white focus:outline-none focus:border-white"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-white mb-2">Your Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full bg-black border border-slate-100 rounded-md px-4 py-2 text-white focus:outline-none focus:border-white"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-white mb-2">Services You Want</label>
          <input
            type="text"
            name="title"
            required
            className="w-full bg-black border border-slate-100 rounded-md px-4 py-2 text-white focus:outline-none focus:border-white"
            placeholder="Web Development, Design, etc."
          />
        </div>
        <div>
          <label className="block text-white mb-2">Your Idea</label>
          <textarea
            name="message"
            rows="4"
            required
            className="w-full bg-black border border-slate-100 rounded-md px-4 py-2 text-white focus:outline-none focus:border-white"
            placeholder="Tell me about your project..."
          />
        </div>
        <input
          type="hidden"
          name="time"
          value={new Date().toLocaleString()}
        />

        <button
          type="submit"
          disabled={isSending}
          className={`w-full bg-slate-100 text-black py-3 rounded-md font-semibold hover:bg-slate-200 transition-colors mt-6 ${
            isSending ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSending ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default Contact