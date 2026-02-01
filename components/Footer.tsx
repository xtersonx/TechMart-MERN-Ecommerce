export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/60">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold">TechMart</h3>
            <p className="mt-3 text-sm text-white/60">
              A MERN stack e-commerce platform built as a university project.
              Focused on clean architecture, security, and scalability.
            </p>
          </div>

          {/* Project */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/80">
              Project
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li>MERN Stack</li>
              <li>JWT Authentication</li>
              <li>Role-Based Access</li>
              <li>REST API</li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/80">
              Features
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li>Product Catalog</li>
              <li>Search & Cart</li>
              <li>Orders & Checkout</li>
              <li>Admin Dashboard</li>
            </ul>
          </div>

          {/* Author */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/80">
              Author
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li>Abdel Rahman & Hadi</li>
              <li>Computer Science</li>
              <li>Lebanese International University</li>
              <li className="text-white/40">Academic Project</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <span>
            © {new Date().getFullYear()} TechMart. All rights reserved.
          </span>
          <span>
            Built with React, Next.js, Node.js & MongoDB
          </span>
        </div>
      </div>
    </footer>
  );
}
