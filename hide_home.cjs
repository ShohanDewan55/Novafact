const fs = require('fs');

let content = fs.readFileSync('components/HomeScreen.tsx', 'utf8');

content = content.replace(
  `const [searchTerm, setSearchTerm] = useState('');
  const { language } = useContext(AppContext);`,
  `const [searchTerm, setSearchTerm] = useState('');
  const [isPortalActive, setIsPortalActive] = useState(false);
  const { language } = useContext(AppContext);`
);

content = content.replace(
  `<OfficialPortal onSelectCategory={onSelectCategory} />`,
  `<OfficialPortal onSelectCategory={onSelectCategory} onInternalStateChange={setIsPortalActive} />
      
      {!isPortalActive && (
        <>`
);

const endTarget = `        </div>
      </div>
    </div>
  );
};`;
const endReplacement = `        </div>
      </div>
      </>
      )}
    </div>
  );
};`;
content = content.replace(endTarget, endReplacement);

fs.writeFileSync('components/HomeScreen.tsx', content);

let portal = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');
portal = portal.replace(
  `interface OfficialPortalProps {
  onSelectCategory?: (category: string) => void;
}`,
  `interface OfficialPortalProps {
  onSelectCategory?: (category: string) => void;
  onInternalStateChange?: (isActive: boolean) => void;
}`
);

portal = portal.replace(
  `export const OfficialPortal: React.FC<OfficialPortalProps> = ({ onSelectCategory }) => {
  const { language } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState<'minds' | 'books' | null>(null);`,
  `export const OfficialPortal: React.FC<OfficialPortalProps> = ({ onSelectCategory, onInternalStateChange }) => {
  const { language } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState<'minds' | 'books' | null>(null);

  React.useEffect(() => {
    if (onInternalStateChange) {
      onInternalStateChange(activeSection !== null);
    }
  }, [activeSection, onInternalStateChange]);`
);
fs.writeFileSync('components/OfficialPortal.tsx', portal);
