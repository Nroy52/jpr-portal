import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import jprLogo from '@/assets/jaisirlogo.png';
import shadowImage from '@/assets/shadow-image.jpeg';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Shadow image on the left side */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1/3 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${shadowImage})` }}
      />

      {/* Gradient overlay from left */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/90 to-black" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full text-center space-y-8 animate-fade-in">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <div className="relative">
              <img
                src={jprLogo}
                alt="JPR Logo"
                className="w-48 h-48 lg:w-64 lg:h-64 object-contain"
                style={{ filter: 'drop-shadow(0 0 40px hsl(var(--gold) / 0.6))' }}
              />
              <div
                className="absolute inset-0 blur-3xl opacity-40"
                style={{ background: 'radial-gradient(circle, hsl(var(--gold) / 0.8) 0%, transparent 70%)' }}
              />
            </div>
          </div>

          {/* Name and Bio */}
          <div className="space-y-6">
            <h1
              className="text-5xl lg:text-7xl font-bold text-foreground"
              style={{ color: 'hsl(var(--gold))', textShadow: '0 0 30px rgba(205, 164, 52, 0.4)' }}
            >
              Jai Prathap Reddy
            </h1>

            <p
              className="text-xl lg:text-2xl font-semibold"
              style={{ color: 'hsl(var(--gold))' }}
            >
              Dentist, Army Major (retd), Visionary CEO,<br />
              Vishwa Guru in Becoming
            </p>

            <div className="pt-2 pb-2">
              <p
                className="text-base lg:text-lg"
                style={{ color: 'hsl(var(--gold) / 0.8)' }}
              >
                Two times Global Excellence Award<br />
                by the UK Parliament
              </p>
            </div>

            <blockquote
              className="text-xl lg:text-2xl italic font-semibold pt-6 max-w-2xl mx-auto"
              style={{ color: 'hsl(var(--gold))', borderTop: '1px solid hsl(var(--gold) / 0.3)' }}
            >
              &quot;Crowned by Dharma. Guided by Vision.<br />
              Rising as VishwaGuru.&quot;
            </blockquote>
          </div>

          {/* CTA */}
          <div className="pt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => navigate('/login')}
              size="lg"
              variant="outline"
              className="border-2 px-10 py-6 text-lg shadow-lg transition-transform duration-200 hover:-translate-y-1"
              style={{
                borderColor: 'hsl(var(--gold))',
                color: 'hsl(var(--gold))',
                backgroundColor: 'transparent',
              }}
            >
              Explore the Vision
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
