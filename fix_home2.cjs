const fs = require('fs');
let content = fs.readFileSync('components/HomeScreen.tsx', 'utf8');

content = content.replace(
  `        </div>
      </div>
    </div>
  );`,
  `        </div>
      </div>
      </>
      )}
    </div>
  );`
);
fs.writeFileSync('components/HomeScreen.tsx', content);
