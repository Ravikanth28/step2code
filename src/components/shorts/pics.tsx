// Pictures for the story scene of a short. A few hand-drawn scenes (auto, jars, board…) plus a library of
// line icons. A short names its picture with a string (Short.scenes[].pic); unknown names show a star.
import {
  Ambulance, Apple, Archive, Award, Baby, Banknote, Barcode, Bell, Bike, Binary, Bird, Book, BookOpen, Bot, Box, Boxes, Brain, Building2, Bus, Cake, Calculator,
  CalendarDays, Camera, Car, CarFront, Cat, ChefHat, Clapperboard, Clipboard, ClipboardList, Clock, Code, Coffee, Coins, Compass, Contact, Copy, Cpu, CreditCard,
  Crown, Dice5, Dog, DoorOpen, Droplets, Dumbbell, Egg, Eye, Factory, FileText, Files, Film, Fingerprint, Fish, Flag, Flame, Folder, FolderOpen, Footprints, Fuel,
  Gamepad2, Gauge, Gift, GitBranch, Globe, GraduationCap, Grid3x3, Hammer, Hash, Headphones, Heart, HeartPulse, Hospital, Hourglass, House, IdCard, IndianRupee,
  Key, Keyboard, Landmark, Laptop, Layers, LayoutGrid, Leaf, Library, Lightbulb, Link, ListChecks, ListOrdered, Lock, Mail, Mailbox, Map, MapPin, Medal,
  Megaphone, MemoryStick, MessageCircle, Mic, Milk, Monitor, Mountain, Mouse, Music, Network, Notebook, NotebookPen, Package, Palette, Pencil, PenLine, Phone,
  PiggyBank, Pill, Pizza, Plane, Popcorn, Printer, Puzzle, QrCode, Receipt, Recycle, Repeat, Rocket, RotateCw, Route, Ruler, Scale, ScanLine, School, Scissors,
  Search, Shield, Ship, Shirt, ShoppingBag, ShoppingCart, Shuffle, Signpost, Smartphone, Soup, Sparkles, Sprout, Stamp, Star, Stethoscope, Store, Sun, Table,
  Target, Terminal, Thermometer, Ticket, Timer, Tractor, TrafficCone, Train, TreeDeciduous, TreePine, Trophy, Truck, Tv, Umbrella, Users, Utensils, Wallet,
  Warehouse, Watch, Waves, Wheat, Wifi, Workflow, Wrench, Zap, type LucideIcon,
} from 'lucide-react';

type Icon = LucideIcon;

const ICONS: Record<string, Icon> = {
  ambulance: Ambulance, apple: Apple, archive: Archive, award: Award, baby: Baby, banknote: Banknote, barcode: Barcode, bell: Bell, bike: Bike, binary: Binary,
  bird: Bird, book: Book, 'book-open': BookOpen, bot: Bot, box: Box, boxes: Boxes, brain: Brain, building: Building2, bus: Bus, cake: Cake, calculator: Calculator,
  calendar: CalendarDays, camera: Camera, car: Car, 'car-front': CarFront, cat: Cat, chef: ChefHat, clapperboard: Clapperboard, clipboard: Clipboard,
  'clipboard-list': ClipboardList, clock: Clock, code: Code, coffee: Coffee, coins: Coins, compass: Compass, contact: Contact, copy: Copy, cpu: Cpu,
  'credit-card': CreditCard, crown: Crown, dice: Dice5, dog: Dog, door: DoorOpen, droplets: Droplets, dumbbell: Dumbbell, egg: Egg, eye: Eye, factory: Factory,
  file: FileText, files: Files, film: Film, fingerprint: Fingerprint, fish: Fish, flag: Flag, flame: Flame, folder: Folder, 'folder-open': FolderOpen,
  footprints: Footprints, fuel: Fuel, gamepad: Gamepad2, gauge: Gauge, gift: Gift, branch: GitBranch, globe: Globe, graduation: GraduationCap, grid: Grid3x3,
  hammer: Hammer, hash: Hash, headphones: Headphones, heart: Heart, 'heart-pulse': HeartPulse, hospital: Hospital, hourglass: Hourglass, house: House, 'id-card': IdCard,
  rupee: IndianRupee, key: Key, keyboard: Keyboard, bank: Landmark, laptop: Laptop, layers: Layers, layout: LayoutGrid, leaf: Leaf, library: Library,
  lightbulb: Lightbulb, link: Link, checklist: ListChecks, 'list-ordered': ListOrdered, lock: Lock, mail: Mail, mailbox: Mailbox, map: Map, pin: MapPin,
  medal: Medal, megaphone: Megaphone, ram: MemoryStick, message: MessageCircle, mic: Mic, milk: Milk, monitor: Monitor, mountain: Mountain, mouse: Mouse,
  music: Music, network: Network, notebook: Notebook, 'notebook-pen': NotebookPen, package: Package, palette: Palette, pencil: Pencil, pen: PenLine, phone: Phone,
  'piggy-bank': PiggyBank, pill: Pill, pizza: Pizza, plane: Plane, popcorn: Popcorn, printer: Printer, puzzle: Puzzle, qr: QrCode, receipt: Receipt,
  recycle: Recycle, repeat: Repeat, rocket: Rocket, rotate: RotateCw, route: Route, ruler: Ruler, scale: Scale, scan: ScanLine, school: School, scissors: Scissors,
  search: Search, shield: Shield, ship: Ship, shirt: Shirt, 'shopping-bag': ShoppingBag, cart: ShoppingCart, shuffle: Shuffle, signpost: Signpost,
  smartphone: Smartphone, soup: Soup, sparkles: Sparkles, sprout: Sprout, stamp: Stamp, star: Star, stethoscope: Stethoscope, store: Store, sun: Sun, table: Table,
  target: Target, terminal: Terminal, thermometer: Thermometer, ticket: Ticket, timer: Timer, tractor: Tractor, cone: TrafficCone, train: Train,
  tree: TreeDeciduous, pine: TreePine, trophy: Trophy, truck: Truck, tv: Tv, umbrella: Umbrella, users: Users, utensils: Utensils, wallet: Wallet,
  warehouse: Warehouse, watch: Watch, waves: Waves, wheat: Wheat, wifi: Wifi, workflow: Workflow, wrench: Wrench, zap: Zap,
};

/** Hand-drawn scenes (bigger and richer than an icon). */
const SCENES: Record<string, () => JSX.Element> = {
  auto: () => (
    <svg viewBox="0 0 230 125" className="sh-art" role="img" aria-label="Auto rickshaw with a fare meter">
      <rect x="34" y="24" width="140" height="66" rx="28" fill="#f5b84b" />
      <rect x="22" y="66" width="172" height="26" rx="9" fill="#1f7a4d" />
      <rect x="56" y="38" width="50" height="28" rx="7" fill="#0b1022" />
      <rect x="114" y="38" width="44" height="28" rx="7" fill="#0b1022" />
      <circle cx="58" cy="98" r="15" fill="#0b1022" stroke="#8b95c9" strokeWidth="4" />
      <circle cx="164" cy="98" r="15" fill="#0b1022" stroke="#8b95c9" strokeWidth="4" />
      <rect x="156" y="2" width="70" height="28" rx="7" fill="#070b18" stroke="#2fbf8a" />
      <text x="191" y="21" textAnchor="middle" fill="#2fbf8a" fontSize="14" fontFamily="monospace">
        ₹47.50
      </text>
    </svg>
  ),
  jars: () => (
    <svg viewBox="0 0 240 120" className="sh-art" role="img" aria-label="Three kitchen jars with name labels">
      {[
        ['sugar', '5', 18],
        ['rice', '2', 92],
        ['dal', '3', 166],
      ].map(([name, v, x]) => (
        <g key={name as string} transform={`translate(${x} 10)`}>
          <rect x="6" y="0" width="44" height="12" rx="4" fill="#8b95c9" />
          <rect x="0" y="12" width="56" height="86" rx="12" fill="#141b33" stroke="#5b8cff" strokeWidth="2.5" />
          <rect x="8" y="30" width="40" height="18" rx="5" fill="#f5b84b" />
          <text x="28" y="43" textAnchor="middle" fontSize="11" fill="#2b1d00" fontFamily="monospace">
            {name}
          </text>
          <text x="28" y="80" textAnchor="middle" fontSize="20" fill="#f2f4ff" fontFamily="monospace">
            {v}
          </text>
        </g>
      ))}
    </svg>
  ),
  board: () => (
    <svg viewBox="0 0 240 120" className="sh-art" role="img" aria-label="Tea shop price board with blanks">
      <rect x="10" y="6" width="220" height="104" rx="12" fill="#0f2a24" stroke="#2fbf8a" strokeWidth="2.5" />
      <text x="120" y="30" textAnchor="middle" fontSize="13" fill="#7ff0c4" fontFamily="monospace">
        TODAY'S PRICES
      </text>
      {[
        ['Tea', 52],
        ['Coffee', 76],
        ['Vada', 100],
      ].map(([item, y]) => (
        <g key={item as string}>
          <text x="34" y={y as number} fontSize="14" fill="#f2f4ff" fontFamily="monospace">
            {item}
          </text>
          <rect x="140" y={(y as number) - 15} width="62" height="20" rx="5" fill="none" stroke="#f5b84b" strokeDasharray="4 3" />
          <text x="171" y={(y as number) - 1} textAnchor="middle" fontSize="13" fill="#f5b84b" fontFamily="monospace">
            ₹ __
          </text>
        </g>
      ))}
    </svg>
  ),
};

export function ShortPic({ name, size = 92 }: { name: string; size?: number }) {
  const Scene = SCENES[name];
  if (Scene) return <Scene />;
  const I = ICONS[name] ?? Star;
  return (
    <span className="sh-icon" style={{ width: size + 36, height: size + 36 }}>
      <I width={size} height={size} strokeWidth={1.4} aria-hidden />
    </span>
  );
}

/** All picture names a short may use (the checker reads this list). */
export const PIC_NAMES = [...Object.keys(SCENES), ...Object.keys(ICONS)];
