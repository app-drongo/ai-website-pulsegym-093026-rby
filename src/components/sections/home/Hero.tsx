'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Award,
  Globe,
  Activity,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'Join 2,000+ fitness enthusiasts',
  preTitle: 'PulseGym Fitness Studio',
  title: 'Transform Your Body,',
  titleHighlight: 'Elevate Your Mind',
  description:
    "Join PulseGym's energetic community of fitness enthusiasts. Experience world-class group classes, expert personal training, and a supportive environment designed to help you achieve your fitness goals.",
  primaryCTA: 'Start Your Journey',
  secondaryCTA: 'View Classes',
  tertiaryLink: 'Book Free Consultation',
  primaryCTAHref: '/membership',
  secondaryCTAHref: '/classes',
  tertiaryLinkHref: '/consultation',
  showMetricCards: true,
  showTrustBadges: true,
  showSpotlightEffect: true,
  animateOnLoad: true,
  metricsData: [
    {
      icon: 'users',
      label: 'Active Members',
      value: '2,000+',
      subtext: 'Fitness enthusiasts',
      color: 'emerald',
    },
    {
      icon: 'award',
      label: 'Certified',
      value: '15+',
      subtext: 'Expert trainers',
      color: 'blue',
    },
    {
      icon: 'activity',
      label: 'Classes',
      value: '50+',
      subtext: 'Weekly sessions',
      color: 'amber',
    },
    {
      icon: 'trending-up',
      label: 'Success Rate',
      value: '95%',
      subtext: 'Goal achievement',
      color: 'purple',
    },
  ],
  trustBadges: [
    { text: 'Certified Trainers', icon: 'award' },
    { text: 'Modern Equipment', icon: 'zap' },
    { text: 'Group Classes', icon: 'users' },
    { text: 'Personal Training', icon: 'activity' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (config.animateOnLoad) {
      setTimeout(() => setIsAnimated(true), 100);
    }

    if (config.showSpotlightEffect) {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [config.animateOnLoad, config.showSpotlightEffect]);

  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      'trending-up': TrendingUp,
      users: Users,
      zap: Zap,
      shield: Shield,
      award: Award,
      activity: Activity,
      globe: Globe,
    };
    return icons[iconName] || Sparkles;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Premium Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--primary)_0%,transparent_50%)] opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,var(--accent)_0%,transparent_50%)] opacity-10" />

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]" />

      {/* Spotlight Effect */}
      {config.showSpotlightEffect && (
        <div
          className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--primary-rgb, 99, 102, 241), 0.15), transparent 40%)`,
          }}
        />
      )}

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-screen flex-col items-center justify-center py-20 text-center">
          {/* Badge */}
          <div
            className={`mb-8 inline-flex transition-all duration-700 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="group flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
              <span data-editable="badge" className="text-sm font-medium text-foreground">
                {config.badge}
              </span>
            </div>
          </div>

          {/* Pre-title */}
          <div
            className={`mb-4 transition-all duration-700 delay-100 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span
              data-editable="preTitle"
              className="text-sm font-semibold uppercase tracking-wider text-primary"
            >
              {config.preTitle}
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`max-w-5xl text-5xl font-bold tracking-tight transition-all duration-700 delay-200 sm:text-6xl lg:text-7xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span data-editable="title" className="text-foreground">
              {config.title}{' '}
            </span>
            <span className="relative inline-block">
              <span
                data-editable="titleHighlight"
                className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent"
              >
                {config.titleHighlight}
              </span>
              {/* Animated underline */}
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-primary to-accent opacity-50 blur-sm" />
            </span>
          </h1>

          {/* Description */}
          <p
            data-editable="description"
            className={`mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground transition-all duration-700 delay-300 sm:text-xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            {config.description}
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-col items-center gap-4 transition-all duration-700 delay-400 sm:flex-row ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden px-8 text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span className="relative z-10 flex items-center">
                <span data-editable="primaryCTA">{config.primaryCTA}</span>
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              {/* Button shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-border/50 bg-background/50 px-8 text-base font-semibold backdrop-blur-sm transition-all hover:bg-background/80"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>

            <button
              onClick={() => navigate(config.tertiaryLinkHref)}
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              data-editable-href="tertiaryLinkHref"
              data-href={config.tertiaryLinkHref}
            >
              <span data-editable="tertiaryLink">{config.tertiaryLink}</span>
            </button>
          </div>

          {/* Trust Badges */}
          {config.showTrustBadges && (
            <div
              className={`mt-12 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-500 ${
                isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {config.trustBadges.map((badge, idx) => {
                const Icon = getIcon(badge.icon);
                return (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="flex items-center gap-2 border-border/50 bg-background/50 px-3 py-1.5 backdrop-blur-sm"
                  >
                    <Icon className="h-3 w-3" />
                    <span className="text-xs font-medium">{badge.text}</span>
                  </Badge>
                );
              })}
            </div>
          )}

          {/* Floating Metric Cards */}
          {config.showMetricCards && (
            <div className="mt-20 grid w-full max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {config.metricsData.map((metric, idx) => {
                const Icon = getIcon(metric.icon);
                const colorClass = getColorClasses(metric.color);
                return (
                  <Card
                    key={idx}
                    className={`group relative overflow-hidden border bg-background/50 p-6 backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:shadow-xl ${
                      isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                    style={{ transitionDelay: `${600 + idx * 100}ms` }}
                  >
                    {/* Card shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                    <div className="relative">
                      <div className={`mb-3 inline-flex rounded-lg border p-2 ${colorClass}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {metric.label}
                      </div>
                      <div className="mb-1 text-3xl font-bold text-foreground">{metric.value}</div>
                      <div className="text-sm text-muted-foreground">{metric.subtext}</div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
