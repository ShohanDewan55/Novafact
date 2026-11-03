const fs = require('fs');

let content = fs.readFileSync('components/HomeScreen.tsx', 'utf8');

content = content.replace(
  `const [searchTerm, setSearchTerm] = useState('');
  const [isPortalActive, setIsPortalActive] = useState(false);
  const { language } = useContext(AppContext);`,
  `const [searchTerm, setSearchTerm] = useState('');
  const { language } = useContext(AppContext);`
);

content = content.replace(
  `<OfficialPortal onSelectCategory={onSelectCategory} onInternalStateChange={setIsPortalActive} />
      
      {!isPortalActive && (
        <>`,
  `<OfficialPortal onSelectCategory={onSelectCategory} />`
);

content = content.replace(
  `        </div>
      </div>
      </>
      )}
    </div>
  );
};`,
  `        </div>
      </div>
    </div>
  );
};`
);

fs.writeFileSync('components/HomeScreen.tsx', content);
