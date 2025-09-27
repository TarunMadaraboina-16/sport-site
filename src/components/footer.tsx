import Link from "next/link";

const navigation = {
  discover: [
    { name: "Soccer Directory", href: "/sports/soccer" },
    { name: "Find Teams", href: "/sports/soccer" },
    { name: "Find Trainers", href: "/sports/soccer/trainers" },
  ],
  account: [
    { name: "My Account", href: "/account" },
    { name: "Sign Up", href: "/signup" },
    { name: "Sign In", href: "/signin" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Sports Site</h3>
            <p className="text-sm leading-6 text-muted-foreground max-w-xs">
              Find teams, players, and trainers in your area.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Discover</h3>
            <ul role="list" className="mt-6 space-y-4">
              {navigation.discover.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Account</h3>
            <ul role="list" className="mt-6 space-y-4">
              {navigation.account.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul role="list" className="mt-6 space-y-4">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};