const fs = require('fs');
let content = fs.readFileSync('components/HomeScreen.tsx', 'utf8');

// The file currently has:
//       </div>
//     </div>
//   );
// };
// 
// export default memo(HomeScreen);

content = content.replace(/<\/div>\s*<\/div>\s*<\/div>\s*\);\s*};\s*export default memo\(HomeScreen\);/, 
  `      </div>
      </div>
      </>
      )}
    </div>
  );
};

export default memo(HomeScreen);`);
fs.writeFileSync('components/HomeScreen.tsx', content);
