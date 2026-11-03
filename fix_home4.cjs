const fs = require('fs');
let content = fs.readFileSync('components/HomeScreen.tsx', 'utf8');

const target = `        </div>
      </div>
    </div>
  );
};

export default memo(HomeScreen);`;
const replacement = `        </div>
      </div>
      </>
      )}
    </div>
  );
};

export default memo(HomeScreen);`;
content = content.replace(target, replacement);
fs.writeFileSync('components/HomeScreen.tsx', content);
