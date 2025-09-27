import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I create a team?",
    answer:
      "Sign up for an account, navigate to your account dashboard, and click 'Add Team'. Fill out the team details including name, age group, skill level, and contact information. Your team will be listed publicly for players to find and join.",
  },
  {
    question: "How do parents add their children as players?",
    answer:
      "Parents can create an account and add their children as players from their account dashboard. Once added, they can browse teams and trainers to find the right fit for their child's age group and skill level.",
  },
  {
    question: "Can I register multiple teams and players?",
    answer:
      "Yes, you can register and manage multiple teams and players under one account. This is perfect for club administrators or parents with multiple children in sports.",
  },
  {
    question: "How do I become a trainer on the platform?",
    answer:
      "Create an account and add a trainer profile from your dashboard. Include your experience, training types offered, pricing, age groups you work with, and contact information. Your profile will be publicly visible to parents and players looking for training.",
  },
  {
    question: "What sports are currently supported?",
    answer:
      "We currently support Soccer with full features. More sports will be added in the future based on user demand.",
  },
  {
    question: "Is there a cost to use the platform?",
    answer:
      "The platform is completely free to use. This includes creating teams, adding players, trainer profiles, and browsing all available options.",
  },
  {
    question: "How do I find teams or trainers in my area?",
    answer:
      "Use the soccer directory to browse teams, players, and trainers. You can filter by age group, skill level, gender, training type, and search by name or location to find exactly what you're looking for.",
  },
];

export const FAQ = () => {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">FAQs</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </p>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Find answers to common questions about using the platform.
            </p>
          </div>

          <div className="mt-16">
            <Accordion className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};