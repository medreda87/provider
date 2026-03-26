import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { 
  User, 
  Store, 
  Truck, 
  Scissors, 
  Package, 
  Bell, 
  HelpCircle, 
  LogOut,
  Plus,
  Camera,
  Upload,
  Search,
  CheckCircle,
  Shield,
  CreditCard,
  X,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  MessageSquare
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Sidebar = () => {
  const navItems = [
    { name: 'Personal Info', icon: User, path: '/' },
    { name: 'Laundry Info', icon: Store, path: '/laundry' },
    { name: 'Delivery Settings', icon: Truck, path: '/delivery' },
    { name: 'Services', icon: Scissors, path: '/services' },
    { name: 'Products', icon: Package, path: '/products' },
  ];

  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
          <Store size={24} />
        </div>
        <div>
          <h1 className="text-sm font-bold uppercase tracking-wider text-slate-500">WashCloud</h1>
          <p className="text-xs text-slate-400">Laundry Management</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              isActive 
                ? "bg-primary/10 text-primary font-bold" 
                : "text-slate-600 hover:bg-slate-50"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={cn(isActive && "fill-primary/20")} />
                <span className="text-sm font-medium">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
          <div className="size-10 rounded-full bg-slate-200 overflow-hidden">
            <img 
              src="https://picsum.photos/seed/alex/100/100" 
              alt="Alex Morgan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate">Alex Morgan</p>
            <p className="text-[10px] text-slate-500 truncate">Admin Account</p>
          </div>
          <button className="text-slate-400 hover:text-slate-600">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

const Header = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
    <div className="flex flex-col">
      <h2 className="text-lg font-bold">{title}</h2>
      {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
    </div>
    <div className="flex items-center gap-4">
      <div className="hidden md:flex items-center rounded-lg bg-slate-100 px-3 py-1.5">
        <Search size={18} className="text-slate-500 mr-2" />
        <input 
          type="text" 
          placeholder="Search settings..." 
          className="border-none bg-transparent p-0 text-sm focus:ring-0 placeholder-slate-400 w-48"
        />
      </div>
      <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500">
        <Bell size={20} />
      </button>
      <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500">
        <HelpCircle size={20} />
      </button>
      <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
      <button className="btn-primary py-2 px-4 text-sm">Save Changes</button>
    </div>
  </header>
);

// --- Screens ---

const PersonalInfo = () => (
  <div className="p-8 max-w-4xl">
    <div className="mb-8">
      <h2 className="text-3xl font-black tracking-tight text-slate-900">Personal Information</h2>
      <p className="text-slate-500 mt-1 text-lg">Update your details to keep your account up-to-date.</p>
    </div>

    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-8">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="label-text">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-12" placeholder="e.g. Alex Morgan" defaultValue="Alex Morgan" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="label-text">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-12" placeholder="alex@example.com" defaultValue="alex@washcloud.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="label-text">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-12" placeholder="+1 (555) 000-0000" defaultValue="+1 (555) 123-4567" />
            </div>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="label-text">Home Address</label>
            <div className="relative">
              <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-12" placeholder="123 Modern Avenue, Silicon Valley, CA" defaultValue="456 Laundry Lane, Clean City, CC" />
            </div>
          </div>
          
          <div className="md:col-span-2 pt-4 flex items-center justify-between border-t border-slate-100 mt-4">
            <p className="text-xs text-slate-400">Your information is securely encrypted and stored.</p>
            <div className="flex gap-3">
              <button type="button" className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Save Changes</button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div className="p-6 bg-white border border-slate-200 rounded-2xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="size-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
            <Shield size={20} />
          </div>
          <h3 className="font-bold">Security Level</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">Enable two-factor authentication to improve your account safety.</p>
        <button className="text-primary font-semibold text-sm hover:underline flex items-center gap-1">
          Configure Security <ChevronRight size={14} />
        </button>
      </div>
      <div className="p-6 bg-white border border-slate-200 rounded-2xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="size-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
            <CreditCard size={20} />
          </div>
          <h3 className="font-bold">Billing Status</h3>
        </div>
        <p className="text-sm text-slate-500 mb-4">Your next bill of $29.00 will be processed on Oct 24, 2026.</p>
        <button className="text-primary font-semibold text-sm hover:underline flex items-center gap-1">
          View Invoices <ChevronRight size={14} />
        </button>
      </div>
    </div>
  </div>
);

const LaundryInfo = () => (
  <div className="max-w-5xl mx-auto pb-20">
    <div className="px-8 pt-8">
      <div className="relative group">
        <div 
          className="h-64 w-full rounded-2xl bg-slate-200 overflow-hidden relative border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 transition-all shadow-sm bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://picsum.photos/seed/laundry-shop/1200/400')` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all opacity-0 group-hover:opacity-100">
            <Upload size={32} className="text-white mb-2" />
            <span className="text-white text-sm font-medium">Update Cover Photo</span>
          </div>
        </div>
        
        <div className="absolute -bottom-12 left-10">
          <div className="relative group/avatar">
            <div className="size-32 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-lg bg-cover bg-center"
                 style={{ backgroundImage: `url('https://picsum.photos/seed/logo/200/200')` }}>
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/avatar:opacity-100 cursor-pointer transition-all">
                <Camera size={24} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6 md:col-span-2">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span className="size-2 bg-primary rounded-full"></span>
          General Information
        </h3>
      </div>
      <div className="space-y-2">
        <label className="label-text">Laundry Title</label>
        <input className="input-field" placeholder="e.g. Blue Horizon Eco Cleaners" defaultValue="WashCloud Premium Laundry" />
      </div>
      <div className="space-y-2">
        <label className="label-text">Email Address</label>
        <input className="input-field" placeholder="contact@shop.com" defaultValue="contact@washcloud.com" />
      </div>
      <div className="space-y-2 md:col-span-2">
        <label className="label-text">Laundry Description</label>
        <textarea className="input-field h-32" placeholder="Describe your laundry business, unique selling points, and history..." defaultValue="We provide premium eco-friendly laundry and dry cleaning services with a focus on quality and customer satisfaction." />
      </div>
      <div className="space-y-2">
        <label className="label-text">Phone Number</label>
        <div className="relative">
          <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input-field pl-12" placeholder="+1 (555) 000-0000" defaultValue="+1 (555) 987-6543" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="label-text">WhatsApp Business</label>
        <div className="relative">
          <MessageSquare size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input-field pl-12" placeholder="+1 (555) 000-0000" defaultValue="+1 (555) 987-6543" />
        </div>
      </div>
    </div>

    <div className="mt-16 px-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span className="size-2 bg-primary rounded-full"></span>
            Laundry Gallery
          </h3>
          <p className="text-sm text-slate-500 mt-1">Showcase your facility to build trust with customers.</p>
        </div>
        <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
          <Plus size={16} /> Add more photos
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Outside', seed: 'exterior' },
          { label: 'Inside', seed: 'interior' },
          { label: 'Machines', seed: 'machines' },
          { label: 'Work Area', seed: 'work' }
        ].map((item) => (
          <div key={item.label} className="group relative aspect-square rounded-2xl bg-slate-100 border-2 border-dashed border-slate-200 overflow-hidden cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url('https://picsum.photos/seed/${item.seed}/400/400')` }}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Plus size={24} className="text-white" />
            </div>
            <div className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight shadow-sm">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DeliverySettings = () => {
  const [selected, setSelected] = useState('distance');

  const options = [
    { id: 'distance', name: 'By Distance', desc: 'Dynamic pricing based on shop distance.', icon: MapPin },
    { id: 'fixed', name: 'Fixed Price', desc: 'Flat rate regardless of destination.', icon: CreditCard },
    { id: 'threshold', name: 'Free Over Amount', desc: 'Incentivize larger orders.', icon: CheckCircle },
    { id: 'free', name: 'Always Free', desc: 'Offer complimentary delivery.', icon: HelpCircle },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-slate-900">Delivery Settings</h1>
        <p className="mt-2 text-slate-500">Configure how you calculate and charge shipping fees for your laundry orders.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Truck size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Delivery Pricing Model</h3>
            <p className="text-sm text-slate-500">Select the method that best fits your operational logistics.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {options.map((opt) => (
            <label key={opt.id} className="relative flex cursor-pointer group">
              <input 
                type="radio" 
                name="delivery-type" 
                value={opt.id} 
                className="sr-only" 
                checked={selected === opt.id}
                onChange={() => setSelected(opt.id)}
              />
              <div className={cn(
                "flex w-full flex-col rounded-2xl border-2 p-5 transition-all",
                selected === opt.id 
                  ? "border-primary bg-primary/5" 
                  : "border-slate-100 bg-white hover:border-slate-200"
              )}>
                <div className="mb-3 flex items-center justify-between">
                  <opt.icon size={24} className={cn(selected === opt.id ? "text-primary" : "text-slate-400")} />
                  <div className={cn(
                    "size-5 rounded-full border flex items-center justify-center transition-all",
                    selected === opt.id ? "border-primary bg-primary" : "border-slate-300 bg-white"
                  )}>
                    {selected === opt.id && <div className="size-2 rounded-full bg-white" />}
                  </div>
                </div>
                <span className="font-bold text-slate-900">{opt.name}</span>
                <p className="text-xs text-slate-500 mt-1">{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-100 pt-8">
          <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-400">Configuration Details</h4>
          
          <div className="max-w-md space-y-6">
            <div className="space-y-2">
              <label className="label-text">Price per kilometer (MAD)</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">DH</div>
                <input type="number" step="0.1" className="input-field pl-12" defaultValue="5.5" />
              </div>
              <p className="text-xs text-slate-400">Calculated automatically using Google Maps API distance.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-900">Delivery Radius</p>
              <p className="text-xs text-slate-500">Define your service area boundary.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input type="text" defaultValue="25" className="w-20 input-field text-center py-2" />
            <span className="text-sm font-bold text-slate-500">KM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ServicesManagement = () => {
  const [showModal, setShowModal] = useState(false);

  const services = [
    { name: 'Dry Cleaning', price: 15, unit: 'item', desc: 'Professional eco-friendly solvent cleaning for delicate and high-end fabrics.', icon: Scissors, seed: 'dry-clean' },
    { name: 'Ironing', price: 5, unit: 'item', desc: 'Crisp steam pressing for shirts, trousers, and linens. Hand-finished detail.', icon: HelpCircle, seed: 'iron' },
    { name: 'Stain Removal', price: 10, unit: 'treatment', desc: 'Targeted chemical treatment for stubborn oil, wine, and grass stains.', icon: Shield, seed: 'stain' },
  ];

  return (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Total Services', val: '12', trend: '+2 this month' },
          { label: 'Avg. Service Price', val: '$18.50', trend: 'Across categories' },
          { label: 'Active Bookings', val: '148', trend: '15% increase' }
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.val}</h3>
            <div className="mt-2 text-xs text-emerald-500 flex items-center gap-1 font-semibold">
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.name} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5">
            <div className="h-44 bg-slate-100 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <img 
                src={`https://picsum.photos/seed/${service.seed}/600/400`} 
                alt={service.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-white">
                  <service.icon size={18} />
                </div>
                <span className="text-white font-bold">{service.name}</span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">{service.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="text-xl font-black text-primary">
                  ${service.price.toFixed(2)}
                  <span className="text-[10px] text-slate-400 font-medium uppercase ml-1">/ {service.unit}</span>
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-primary transition-colors">
                  <Plus size={20} className="rotate-45" />
                </button>
              </div>
            </div>
          </div>
        ))}

        <button 
          onClick={() => setShowModal(true)}
          className="group bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 hover:border-primary/50 transition-all"
        >
          <div className="size-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/10 mb-4 transition-all">
            <Plus size={32} />
          </div>
          <p className="font-bold text-slate-500 group-hover:text-primary transition-all">Create New Service</p>
          <p className="text-xs text-slate-400 mt-1">Configure pricing and images</p>
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Add New Service</h3>
                <p className="text-sm text-slate-500">Define your service details and pricing model.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="label-text">Service Name</label>
                  <input className="input-field" placeholder="e.g. Wash & Fold" />
                </div>
                <div className="space-y-2">
                  <label className="label-text">Category</label>
                  <select className="input-field">
                    <option>Laundry</option>
                    <option>Cleaning</option>
                    <option>Pressing</option>
                    <option>Alteration</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="label-text">Description</label>
                <textarea className="input-field h-24" placeholder="Describe the service process..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="label-text">Price ($)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <input type="number" className="input-field pl-8" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="label-text">Unit Type</label>
                  <select className="input-field">
                    <option>Per Item</option>
                    <option>Per KG</option>
                    <option>Flat Rate</option>
                    <option>Per Load</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 flex items-center justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary px-8">Save Service</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProductsPlaceholder = () => (
  <div className="p-8 flex flex-col items-center justify-center h-full text-center">
    <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
      <Package size={40} />
    </div>
    <h2 className="text-2xl font-bold text-slate-900">Products Coming Soon</h2>
    <p className="text-slate-500 mt-2">We are working on a new inventory management system for your laundry shop.</p>
  </div>
);

// --- Main App ---

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col bg-background-light">
          <Routes>
            <Route path="/" element={
              <>
                <Header title="Welcome back, Alex" subtitle="Manage your profile and preferences here." />
                <PersonalInfo />
              </>
            } />
            <Route path="/laundry" element={
              <>
                <Header title="Laundry Details" subtitle="Configure your business profile and gallery." />
                <LaundryInfo />
              </>
            } />
            <Route path="/delivery" element={
              <>
                <Header title="Delivery Settings" subtitle="Configure how you calculate and charge shipping fees." />
                <DeliverySettings />
              </>
            } />
            <Route path="/services" element={
              <>
                <Header title="Services Management" subtitle="Configure and monitor your service offerings." />
                <ServicesManagement />
              </>
            } />
            <Route path="/products" element={
              <>
                <Header title="Products Inventory" subtitle="Manage your retail products and supplies." />
                <ProductsPlaceholder />
              </>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
