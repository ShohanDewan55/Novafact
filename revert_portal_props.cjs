const fs = require('fs');

let content = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');

content = content.replace(
  `interface OfficialPortalProps {
  onSelectCategory?: (category: string) => void;
  onInternalStateChange?: (isActive: boolean) => void;
}`,
  `interface OfficialPortalProps {
  onSelectCategory?: (category: string) => void;
}`
);

content = content.replace(
  `export const OfficialPortal: React.FC<OfficialPortalProps> = ({ onSelectCategory, onInternalStateChange }) => {
  const { language } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState<'minds' | 'books' | null>(null);

  React.useEffect(() => {
    if (onInternalStateChange) {
      onInternalStateChange(activeSection !== null);
    }
  }, [activeSection, onInternalStateChange]);`,
  `export const OfficialPortal: React.FC<OfficialPortalProps> = ({ onSelectCategory }) => {
  const { language } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState<'minds' | 'books' | null>(null);`
);

fs.writeFileSync('components/OfficialPortal.tsx', content);
