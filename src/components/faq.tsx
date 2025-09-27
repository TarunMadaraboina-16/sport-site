import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I create my own league?",
    answer:
      "Creating your own league is simple! Sign up for an account, navigate to the 'Create League' section, and follow the step-by-step setup process. You'll be able to customize rules, schedule matches, and invite teams to join.",
  },
  {
    question: "Can I register multiple teams?",
    answer:
      "Yes, you can register and manage multiple teams under one account. This is perfect for club administrators who oversee different age groups or divisions. Each team can have its own roster, schedule, and statistics.",
  },
  {
    question: "How do parents add their children as players?",
    answer:
      "Parents can create a parent account and then add their children as players. Once added, they can apply to join teams on behalf of their children. Team managers will receive applications and can approve or decline them.",
  },
  {
    question: "What sports are currently supported?",
    answer:
      "We currently support Soccer with full features. Basketball, Football, Tennis, and other sports are coming soon. Each sport will have customized features specific to its rules and requirements.",
  },
  {
    question: "Is there a cost to use the platform?",
    answer:
      "The platform is completely free to use. This includes creating leagues, registering teams, managing rosters, and all player registration features.",
  },
  {
    question: "How do I find leagues or teams to join?",
    answer:
      "Use our browse feature to search for leagues and teams in your area. You can filter by sport, age group, skill level, and location. Each listing shows details about the league/team including requirements and how to apply.",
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
              Can't find what you're looking for? Feel free to{" "}
              <a href="/contact" className="font-semibold text-primary hover:text-primary/80">
                contact our support team
              </a>
              .
            </p>
          </div>

          <div className="mt-16">
            <Accordion type="single" collapsible className="w-full">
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