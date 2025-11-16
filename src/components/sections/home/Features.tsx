'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  badge: 'Why Choose PulseGym',
  mainTitle: 'Complete Fitness Experience',
  mainTitleHighlight: 'Built for Your Transformation',
  mainDescription:
    'Experience the ultimate fitness journey at PulseGym with our comprehensive facilities, expert trainers, and supportive community designed for your success.',
  feature1Title: 'High-Intensity Interval Training',
  feature1Description:
    'Burn calories and build strength with our signature HIIT classes. Available Monday, Wednesday, and Friday mornings with certified trainers.',
  feature1Badge: 'HIIT Classes',
  feature1Image:
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature2Title: 'Certified Personal Trainers',
  feature2Description:
    'Work with our team of 4 certified fitness professionals who specialize in strength training, weight loss, and athletic performance.',
  feature2Badge: 'Expert Trainers',
  feature2Image:
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature3Title: 'Premium Amenities',
  feature3Description:
    'Enjoy our modern locker rooms, refreshing showers, healthy smoothie bar, and complimentary parking for all members.',
  feature3Badge: 'Full Amenities',
  feature3Image:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature4Title: 'Flexible Membership Options',
  feature4Description:
    'Three membership tiers from Basic ($49/month) to Elite ($129/month) with unlimited classes and personal training options.',
  feature4Badge: 'Membership Plans',
  feature4Image:
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  ctaQuestion: 'Ready to transform your body and elevate your mind?',
  primaryCTA: 'Start Your Journey',
  primaryCTAHref: '/membership',
  secondaryCTA: 'Book Free Consultation',
  secondaryCTAHref: '/consultation',
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const features = [
    {
      title: config.feature1Title,
      description: config.feature1Description,
      badge: config.feature1Badge,
      image: config.feature1Image,
    },
    {
      title: config.feature2Title,
      description: config.feature2Description,
      badge: config.feature2Badge,
      image: config.feature2Image,
    },
    {
      title: config.feature3Title,
      description: config.feature3Description,
      badge: config.feature3Badge,
      image: config.feature3Image,
    },
    {
      title: config.feature4Title,
      description: config.feature4Description,
      badge: config.feature4Badge,
      image: config.feature4Image,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20 text-primary">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 bg-card/50 backdrop-blur-sm"
            >
              {/* Feature Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge
                    variant="secondary"
                    className="bg-primary/90 text-primary-foreground border-0"
                  >
                    <span data-editable={`feature${index + 1}Badge`}>{feature.badge}</span>
                  </Badge>
                </div>
              </div>

              <CardHeader className="relative pb-2">
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                  <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="relative">
                <CardDescription className="text-base leading-relaxed text-muted-foreground">
                  <span data-editable={`feature${index + 1}Description`}>
                    {feature.description}
                  </span>
                </CardDescription>
              </CardContent>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/30 transition-colors duration-500 pointer-events-none" />

              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground mb-6 font-medium">
              <span data-editable="ctaQuestion">{config.ctaQuestion}</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-4 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate(config.primaryCTAHref)}
                data-editable-href="primaryCTAHref"
                data-href={config.primaryCTAHref}
              >
                <span data-editable="primaryCTA">{config.primaryCTA}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg font-semibold border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                onClick={() => navigate(config.secondaryCTAHref)}
                data-editable-href="secondaryCTAHref"
                data-href={config.secondaryCTAHref}
              >
                <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
