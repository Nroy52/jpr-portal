import { useEffect, useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faTooth,
  faGlobe,
  faRobot,
  faMedal,
  faCartShopping,
  faCity,
  faGraduationCap,
  faPodcast,
  faSeedling,
  faChessKnight,
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedinIn, faTwitter, faFacebookF, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import jprLogo from '@/assets/jaisirlogo.png';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const COLORS = {
  bgDark: '#0B0B0D',
  bgCard: '#14161B',
  text: '#E8E8EC',
  gold: '#CDA434',
  blue: '#4169E1',
  subtext: '#B3B3B8',
  stroke: '#1F2128',
} as const;

type Pillar = {
  icon: IconDefinition;
  title: string;
  desc: string;
  path: string;
};

const pillarsLeft: readonly Pillar[] = [
  { icon: faTooth, title: 'Dentistry', path: '/visions/dentistry', desc: 'Global leader in implantology and laser dentistry.' },
  { icon: faGlobe, title: 'Entrepreneurship', path: '/visions/entrepreneurship', desc: 'Founder & CEO of multi-sector enterprises.' },
  { icon: faRobot, title: 'AI Innovation', path: '/visions/ai-innovation', desc: 'Building next-gen AI assistants and platforms.' },
  { icon: faMedal, title: 'Leadership', path: '/visions/leadership', desc: 'Military discipline shaping global ventures.' },
  { icon: faCartShopping, title: 'Market', path: '/visions/market', desc: 'Curating premium marketplaces worldwide.' },
] as const;

const pillarsRight: readonly Pillar[] = [
  { icon: faCity, title: 'Real Estate', path: '/visions/real-estate', desc: 'Designing eco-villages and smart cities.' },
  { icon: faGraduationCap, title: 'Education', path: '/visions/education', desc: 'Mentoring future leaders and talents.' },
  { icon: faPodcast, title: 'Podcasts', path: '/visions/podcasts', desc: 'Sharing culture and history via media.' },
  { icon: faSeedling, title: 'Philanthropy', path: '/visions/philanthropy', desc: 'Transforming communities with social projects.' },
  { icon: faChessKnight, title: 'Strategy', path: '/visions/strategy', desc: 'Architecting visions for societies and businesses.' },
] as const;

const pillars = [...pillarsLeft, ...pillarsRight];

const Login = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    logout();
  }, [logout]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const success = login(email, password);

      if (success) {
        toast.success('Welcome back!');
        navigate('/dashboard');
        setIsDialogOpen(false);
      } else {
        toast.error('Invalid email or password');
      }

      setIsLoading(false);
    }, 400);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 md:px-6 md:py-12"
      style={{ backgroundColor: COLORS.bgDark, color: COLORS.text }}
    >
      <main className="flex w-full max-w-5xl flex-col items-center text-center gap-10 md:gap-12">
        <div className="flex flex-col items-center gap-6">
          <img
            src={jprLogo}
            alt="Logo"
            className="w-32 md:w-56 mx-auto object-contain mix-blend-screen"
            style={{ filter: 'drop-shadow(0 0 35px rgba(205, 164, 52, 0.4))' }}
          />

          <div className="space-y-3">
            <h1 className="text-3xl md:text-5xl font-bold" style={{ color: COLORS.gold }}>
              Dr (Maj) Jai Prathap Reddy
            </h1>
            <p className="text-base md:text-xl" style={{ color: COLORS.subtext }}>
              Strategic partner to the world's visionaries
            </p>
            <p className="text-base md:text-xl" style={{ color: COLORS.subtext }}>
              I do not chase scale. I sculpt legacy.
            </p>
          </div>
        </div>

        <div className="grid w-full max-w-4xl gap-3 md:gap-4 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <Link key={pillar.title} to={pillar.path} className="block">
              <div
                className="flex items-center justify-center gap-3 rounded-xl px-4 py-3 md:px-8 md:py-4 border transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
                style={{ background: COLORS.bgCard, borderColor: COLORS.stroke }}
              >
                <div
                  className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full"
                  style={{ background: 'rgba(205, 164, 52, 0.12)' }}
                >
                  <FontAwesomeIcon icon={pillar.icon} className="text-base md:text-lg" style={{ color: COLORS.gold }} />
                </div>
                <span className="text-sm md:text-base font-semibold" style={{ color: COLORS.gold }}>
                  {pillar.title}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="px-6 py-3 md:px-8 md:py-4 font-semibold text-lg border-2"
                style={{ background: COLORS.gold, color: COLORS.bgDark, borderColor: COLORS.gold }}
              >
                Login
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Access the portal</DialogTitle>
                <DialogDescription>Use your organisation email and password to continue.</DialogDescription>
              </DialogHeader>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ceo@raghava.ai"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>
              <div className="rounded-md bg-muted/70 p-3 text-left text-xs text-muted-foreground">
                <p className="font-medium">Demo Credentials</p>
                <ul className="mt-2 space-y-1">
                  <li>CEO: ceo@raghava.ai / password123</li>
                  <li>Director: director@raghava.ai / password123</li>
                  <li>Admin: admin@raghava.ai / password123</li>
                  <li>Staff: staff@raghava.ai / password123</li>
                </ul>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            className="px-6 py-3 md:px-8 md:py-4 font-semibold text-lg border-2"
            style={{ borderColor: COLORS.gold, color: COLORS.gold, background: 'transparent' }}
            onClick={() => navigate('/signup')}
          >
            Signup
            <ArrowRight className="ml-2 inline h-5 w-5" />
          </Button>

          <p className="text-sm" style={{ color: COLORS.subtext }}>
            Need access for your team? <span style={{ color: COLORS.gold }}>Contact HQ</span>
          </p>
        </div>
      </main>

      <footer
        className="mt-12 md:mt-16 w-full border-t px-4 py-6"
        style={{ borderColor: COLORS.stroke, background: COLORS.bgCard, color: COLORS.subtext }}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center text-xs md:text-sm">
          <div>
            <strong style={{ color: COLORS.gold }}>Jai Reddy HQ</strong> | London, UK
          </div>
          <div>Email: hello@jaireddy.com | Phone: +44 123 456 789</div>
          <div className="flex items-center gap-4" style={{ color: COLORS.gold }}>
            <FontAwesomeIcon icon={faLinkedinIn} className="h-5 w-5" />
            <FontAwesomeIcon icon={faTwitter} className="h-5 w-5" />
            <FontAwesomeIcon icon={faFacebookF} className="h-5 w-5" />
            <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" />
          </div>
          <div style={{ color: COLORS.subtext }}>&copy; 2025 Dr Jai Prathap Reddy. All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
