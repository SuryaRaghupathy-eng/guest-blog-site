import { Helmet } from "react-helmet";

export function About() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <Helmet>
        <title>About Us | Editorial</title>
      </Helmet>
      
      <div className="container-content">
        <h1 className="text-5xl font-display font-bold mb-8">About Editorial</h1>
        <div className="prose prose-lg prose-neutral font-serif text-muted-foreground">
          <p className="lead text-xl text-foreground font-sans">
            We are a collective of writers, thinkers, and creators dedicated to high-quality storytelling in the digital age.
          </p>
          <p>
            Founded in 2024, Editorial started as a simple experiment: could we create a space on the internet that felt calm, collected, and thoughtful? In an era of clickbait and noise, we wanted to signal-boost the stories that actually matter.
          </p>
          <p>
            Our team covers everything from the latest breakthroughs in technology to the subtle art of living well. We believe that good writing can change minds, and great storytelling can change the world.
          </p>
          <hr className="my-12 border-border" />
          <h2 className="font-sans text-foreground">Our Mission</h2>
          <p>
            To provide clarity in a complex world. To champion nuance over polarization. To celebrate the craft of writing.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <Helmet>
        <title>Contact Us | Editorial</title>
      </Helmet>

      <div className="container-content">
        <div className="text-center mb-16">
           <h1 className="text-5xl font-display font-bold mb-6">Get in Touch</h1>
           <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
             Have a story tip, a question, or just want to say hello? We'd love to hear from you.
           </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <input className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <input className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="jane@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea rows={6} className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all resize-none" placeholder="How can we help you?" />
            </div>

            <button className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:opacity-90 transition-opacity">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
