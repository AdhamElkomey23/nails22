import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertBookingSchema, type InsertBooking } from "@shared/schema";
import { Sparkles, Clock, Star, Instagram, Mail, Phone, MapPin, Facebook, Loader2 } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/Luxury_salon_hero_interior_9864d931.png";
import salonWideImage from "@assets/generated_images/Salon_wide_interior_shot_d75b78ed.png";
import hairWashImage from "@assets/generated_images/Hair_wash_service_closeup_1e206da0.png";
import hairStylingImage from "@assets/generated_images/Hair_styling_service_7f6fe4d8.png";
import hairTreatmentImage from "@assets/generated_images/Hair_treatment_service_043559d1.png";
import hairColorImage from "@assets/generated_images/Hair_coloring_service_1c14735d.png";
import testimonial1Image from "@assets/generated_images/Client_testimonial_woman_1_096e6654.png";
import testimonial2Image from "@assets/generated_images/Client_testimonial_woman_2_49bbbe1a.png";
import testimonial3Image from "@assets/generated_images/Client_testimonial_woman_3_e438ad80.png";
import transformationImage from "@assets/generated_images/Hair_transformation_showcase_1_249f21c1.png";
import salonDetailImage from "@assets/generated_images/Salon_interior_detail_1_c90ec900.png";
import happyClientImage from "@assets/generated_images/Happy_client_moment_978cb1cb.png";
import styledHairImage from "@assets/generated_images/Styled_hair_closeup_7734d74c.png";
import treatmentRoomImage from "@assets/generated_images/Treatment_room_interior_a2a2a792.png";
import productsImage from "@assets/generated_images/Salon_products_display_c7ba78f8.png";

const services = [
  {
    name: "Hair Wash",
    description: "Luxurious cleansing ritual with premium products and relaxing scalp massage",
    image: hairWashImage,
    duration: "30 min",
    price: "45",
  },
  {
    name: "Styling",
    description: "Expert styling for any occasion, from elegant updos to flowing waves",
    image: hairStylingImage,
    duration: "60 min",
    price: "85",
  },
  {
    name: "Hair Treatment",
    description: "Deep conditioning and restorative treatments for healthy, vibrant hair",
    image: hairTreatmentImage,
    duration: "45 min",
    price: "95",
  },
  {
    name: "Hair Colour",
    description: "Professional coloring services with premium products and color expertise",
    image: hairColorImage,
    duration: "120 min",
    price: "145",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    service: "Hair Colour & Styling",
    image: testimonial1Image,
    quote: "Absolutely stunning results! The team at Ambiance transformed my hair beyond my expectations. The atmosphere is so calming and luxurious.",
    rating: 5,
  },
  {
    name: "Michelle Chen",
    service: "Hair Treatment",
    image: testimonial2Image,
    quote: "Best salon experience I've ever had. My hair has never felt healthier. The treatment was relaxing and the results are incredible!",
    rating: 5,
  },
  {
    name: "Emma Williams",
    service: "Styling",
    image: testimonial3Image,
    quote: "The stylists are true artists. They listened to exactly what I wanted and delivered perfection. I left feeling absolutely beautiful.",
    rating: 5,
  },
];

const galleryImages = [
  transformationImage,
  salonDetailImage,
  happyClientImage,
  styledHairImage,
  treatmentRoomImage,
  productsImage,
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

export default function Home() {
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertBooking>({
    resolver: zodResolver(insertBookingSchema),
    mode: "onChange",
    defaultValues: {
      service: "",
      date: "",
      time: "",
      name: "",
      email: "",
      phone: "",
      specialRequests: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: InsertBooking) => {
      return await apiRequest("POST", "/api/bookings", data);
    },
    onSuccess: () => {
      form.reset();
      setBookingSuccess(true);
      toast({
        title: "Booking Confirmed!",
        description: "We've sent a confirmation email. We can't wait to see you!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const resetBookingForm = () => {
    setBookingSuccess(false);
    setBookingStep(1);
    setSelectedService("");
    setSelectedDate(undefined);
    setSelectedTime("");
    form.reset();
  };

  // Sync selections with form state
  useEffect(() => {
    if (selectedService) {
      form.setValue("service", selectedService, { shouldValidate: true });
    }
  }, [selectedService, form]);

  useEffect(() => {
    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      form.setValue("date", formattedDate, { shouldValidate: true });
    }
  }, [selectedDate, form]);

  useEffect(() => {
    if (selectedTime) {
      form.setValue("time", selectedTime, { shouldValidate: true });
    }
  }, [selectedTime, form]);

  const onSubmit = async (data: InsertBooking) => {
    bookingMutation.mutate(data);
  };

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight mb-6" data-testid="text-hero-title">
            Ambiance Beauty Salon
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 tracking-wide" data-testid="text-hero-subtitle">
            Where Luxury Meets Tranquility
          </p>
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="text-sm uppercase tracking-wider rounded-full bg-primary text-primary-foreground backdrop-blur-sm"
            data-testid="button-book-experience"
          >
            Book Your Experience
          </Button>
        </div>
        <button
          onClick={() => document.getElementById("introduction")?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      {/* Introduction Section */}
      <section id="introduction" className="py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-light mb-6" data-testid="text-intro-title">
                Discover Excellence in Hair Care
              </h2>
              <p className="text-base md:text-lg font-light leading-relaxed text-muted-foreground mb-8" data-testid="text-intro-description">
                At Ambiance Beauty Salon, we believe that beauty begins with care. Our expert stylists 
                combine artistry with premium products to create a transformative experience that leaves 
                you feeling refreshed, confident, and absolutely radiant.
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-light text-primary mb-2" data-testid="text-stat-years">10+</div>
                  <div className="text-sm text-muted-foreground">Years Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-light text-primary mb-2" data-testid="text-stat-clients">5,000+</div>
                  <div className="text-sm text-muted-foreground">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-light text-primary mb-2" data-testid="text-stat-stylists">15</div>
                  <div className="text-sm text-muted-foreground">Expert Stylists</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img
                src={salonWideImage}
                alt="Salon interior"
                className="w-full h-full object-cover"
                data-testid="img-salon-interior"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto" data-testid="text-services-subtitle">
              Indulge in our carefully curated selection of premium hair care services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover-elevate transition-all duration-300 group cursor-pointer"
                data-testid={`card-service-${index}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-testid={`img-service-${index}`}
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl mb-2" data-testid={`text-service-name-${index}`}>
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span data-testid={`text-service-duration-${index}`}>{service.duration}</span>
                    </div>
                    <div className="font-serif text-lg text-primary" data-testid={`text-service-price-${index}`}>
                      From ${service.price}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-booking-title">
              Book Your Appointment
            </h2>
            <p className="text-muted-foreground text-lg font-light" data-testid="text-booking-subtitle">
              Experience luxury and tranquility in just a few simple steps
            </p>
          </div>

          {bookingSuccess ? (
            <Card className="p-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="font-serif text-3xl mb-4" data-testid="text-booking-success">
                Booking Confirmed!
              </h3>
              <p className="text-muted-foreground text-lg mb-8" data-testid="text-booking-success-message">
                Thank you for choosing Ambiance Beauty Salon. We've sent a confirmation email with all the details. 
                We can't wait to pamper you!
              </p>
              <Button
                size="lg"
                onClick={resetBookingForm}
                data-testid="button-new-booking"
              >
                Book Another Appointment
              </Button>
            </Card>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card className="p-8 md:p-12">
                  {/* Step Indicators */}
                  <div className="flex justify-center mb-12">
                    <div className="flex items-center gap-4">
                      {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                              bookingStep >= step
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                            data-testid={`indicator-step-${step}`}
                          >
                            {step}
                          </div>
                          {step < 3 && (
                            <div
                              className={`w-12 h-0.5 ${
                                bookingStep > step ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 1: Service Selection */}
                  {bookingStep === 1 && (
                    <div className="space-y-8">
                      <h3 className="font-serif text-2xl md:text-3xl text-center mb-8" data-testid="text-step-1-title">
                        Choose Your Service
                      </h3>
                      {selectedService && selectedDate && selectedTime && (
                        <Card className="p-4 bg-muted/50 mb-6">
                          <p className="text-sm text-muted-foreground text-center">
                            Previously selected: <span className="font-medium text-foreground">{selectedService}</span> on{" "}
                            <span className="font-medium text-foreground">{selectedDate.toLocaleDateString()}</span> at{" "}
                            <span className="font-medium text-foreground">{selectedTime}</span>
                          </p>
                        </Card>
                      )}
                      <div className="grid md:grid-cols-2 gap-6">
                        {services.map((service, index) => (
                          <Card
                            key={index}
                            onClick={() => {
                              setSelectedService(service.name);
                              form.setValue("service", service.name, { shouldValidate: true });
                            }}
                            className={`cursor-pointer transition-all ${
                              selectedService === service.name
                                ? "ring-2 ring-primary"
                                : ""
                            }`}
                            data-testid={`card-booking-service-${index}`}
                          >
                            <CardContent className="p-6">
                              <div className="flex items-start gap-4">
                                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                  <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-serif text-xl mb-1" data-testid={`text-booking-service-name-${index}`}>
                                    {service.name}
                                  </h4>
                                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <span data-testid={`text-booking-service-duration-${index}`}>{service.duration}</span>
                                    <span>•</span>
                                    <span className="text-primary font-medium" data-testid={`text-booking-service-price-${index}`}>
                                      ${service.price}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button
                          type="button"
                          onClick={() => selectedService && setBookingStep(2)}
                          disabled={!selectedService}
                          size="lg"
                          data-testid="button-next-step-1"
                        >
                          Continue
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Date & Time Selection */}
                  {bookingStep === 2 && (
                    <div className="space-y-8">
                      <h3 className="font-serif text-2xl md:text-3xl text-center mb-8" data-testid="text-step-2-title">
                        Select Date & Time
                      </h3>
                      {selectedService && (
                        <Card className="p-4 bg-muted/50 mb-6">
                          <p className="text-sm text-muted-foreground text-center">
                            Service: <span className="font-medium text-foreground">{selectedService}</span>
                          </p>
                        </Card>
                      )}
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <Label className="text-base mb-4 block">Choose a Date</Label>
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => {
                              setSelectedDate(date);
                              if (date) {
                                const formattedDate = date.toISOString().split("T")[0];
                                form.setValue("date", formattedDate, { shouldValidate: true });
                              }
                            }}
                            disabled={(date) => {
                              const today = new Date();
                              today.setHours(0, 0, 0, 0);
                              const compareDate = new Date(date);
                              compareDate.setHours(0, 0, 0, 0);
                              return compareDate < today || date.getDay() === 0;
                            }}
                            className="rounded-lg border w-full"
                            data-testid="calendar-date-picker"
                          />
                        </div>
                        <div>
                          <Label className="text-base mb-4 block">Choose a Time</Label>
                          <div className="grid grid-cols-2 gap-3">
                            {timeSlots.map((time, index) => (
                              <Button
                                key={index}
                                type="button"
                                variant={selectedTime === time ? "default" : "outline"}
                                onClick={() => {
                                  setSelectedTime(time);
                                  form.setValue("time", time, { shouldValidate: true });
                                }}
                                className="w-full"
                                data-testid={`button-time-slot-${index}`}
                              >
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setBookingStep(1)}
                          size="lg"
                          data-testid="button-back-step-2"
                        >
                          Back
                        </Button>
                        <Button
                          type="button"
                          onClick={() => selectedDate && selectedTime && setBookingStep(3)}
                          disabled={!selectedDate || !selectedTime}
                          size="lg"
                          data-testid="button-next-step-2"
                        >
                          Continue
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Contact Information */}
                  {bookingStep === 3 && (
                    <div className="space-y-8">
                      <h3 className="font-serif text-2xl md:text-3xl text-center mb-8" data-testid="text-step-3-title">
                        Your Information
                      </h3>
                      {selectedService && selectedDate && selectedTime && (
                        <Card className="p-4 bg-muted/50 mb-6">
                          <div className="text-sm text-muted-foreground text-center space-y-1">
                            <p>
                              Service: <span className="font-medium text-foreground">{selectedService}</span>
                            </p>
                            <p>
                              Date & Time: <span className="font-medium text-foreground">{selectedDate.toLocaleDateString()}</span> at{" "}
                              <span className="font-medium text-foreground">{selectedTime}</span>
                            </p>
                          </div>
                        </Card>
                      )}
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base">Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Enter your full name"
                                  className="p-4 rounded-lg"
                                  data-testid="input-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base">Email Address</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="email"
                                  placeholder="your.email@example.com"
                                  className="p-4 rounded-lg"
                                  data-testid="input-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base">Phone Number</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  type="tel"
                                  placeholder="(555) 123-4567"
                                  className="p-4 rounded-lg"
                                  data-testid="input-phone"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="specialRequests"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base">Special Requests (Optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  {...field}
                                  placeholder="Any specific requests or preferences?"
                                  className="resize-none rounded-lg min-h-[100px]"
                                  data-testid="textarea-special-requests"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="flex justify-between pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setBookingStep(2)}
                          size="lg"
                          disabled={bookingMutation.isPending}
                          data-testid="button-back-step-3"
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          size="lg"
                          disabled={bookingMutation.isPending || !form.formState.isValid}
                          data-testid="button-confirm-booking"
                        >
                          {bookingMutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Confirming...
                            </>
                          ) : (
                            "Confirm Booking"
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              </form>
            </Form>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-testimonials-title">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-lg font-light" data-testid="text-testimonials-subtitle">
              Hear from those who've experienced the Ambiance difference
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8" data-testid={`card-testimonial-${index}`}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-2 ring-primary/20">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-testimonial-${index}`}
                    />
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" data-testid={`icon-star-${index}-${i}`} />
                    ))}
                  </div>
                  <p className="font-serif italic text-lg mb-6 leading-relaxed" data-testid={`text-testimonial-quote-${index}`}>
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="font-medium" data-testid={`text-testimonial-name-${index}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-service-${index}`}>
                      {testimonial.service}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-instagram-title">
              Follow Our Transformations
            </h2>
            <p className="text-muted-foreground text-lg font-light mb-6" data-testid="text-instagram-subtitle">
              See our latest work and daily inspiration
            </p>
            <div className="flex items-center justify-center gap-2 text-primary font-medium">
              <Instagram className="w-5 h-5" />
              <span data-testid="text-instagram-handle">@ambiancebeautysalon</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-lg hover-elevate transition-all duration-300 cursor-pointer"
                data-testid={`card-gallery-${index}`}
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  data-testid={`img-gallery-${index}`}
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full"
              data-testid="button-follow-instagram"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Follow Us on Instagram
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl mb-4" data-testid="text-footer-brand">
                Ambiance Beauty Salon
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-footer-tagline">
                Where luxury meets tranquility. Experience the art of beauty care.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Business Hours</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between" data-testid="text-hours-weekday">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between" data-testid="text-hours-saturday">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between" data-testid="text-hours-sunday">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span data-testid="text-footer-address">123 Luxury Lane, Beverly Hills, CA 90210</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span data-testid="text-footer-phone">(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span data-testid="text-footer-email">hello@ambiancebeauty.com</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-4">Newsletter</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Join our beauty community
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button size="icon" data-testid="button-newsletter-subscribe">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex gap-3 mt-6">
                <Button size="icon" variant="outline" className="rounded-full" data-testid="button-social-instagram">
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="outline" className="rounded-full" data-testid="button-social-facebook">
                  <Facebook className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p data-testid="text-footer-copyright">
              © 2025 Ambiance Beauty Salon. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
