import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "XO Socarrat Fried Rice,serves 2",
  "400g cold cooked rice;2T sweet soy,1T soy,1t fish+oyster sauce,2t lime,1t sambal;150g shell-on shrimp,100g char siu;80g peas,40g pickled ginger,4 scallions whites+greens;2 eggs,1 salted yolk;XO:2T dried shrimp,1T scallop,2 chillies,2T chilli oil;4 garlic,3 shallots,4 makrut leaf,1t shrimp paste,3T oil,1t sesame oil,2T fried shallots,lime",
  "1 Off 2m:rub yolk in till gold+separate",
  "2 Med 2m:shells fragrant;strain back;XO 60s crisp,aside",
  "3 High:char siu 90s darken,shrimp 60s pink;out",
  "4 High:shallot+whites+paste 30s;garlic+leaf 15s;press rice 90s still,base gold",
  "5 High:sauce on wok wall 45s;peas+ginger 60s;egg centre 30s,fold shards in;protein 30s",
  "6 Off 30s:greens,sesame,XO,shallots,lime;sweet-sour-salty,shrimp-deep,crisp+gold",
  "Vars:A)100g chicken for char siu,marinate soy+pepper.B)150g kimchi squeezed,1T gochujang;no sweet soy/ginger",
  "Tips Separate:cold rice,yolk coat,roomy wok.Smoky:smoking wok,sauce on wall,90s crust.Never soggy:dry ginger,scant sauce,no lid",
];

const recipe = lines.join("\n") + "\n";

function emit(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), recipe, "utf8");
    return true;
  } catch {
    return false;
  }
}

const targets = ["/output", process.env.MAKEFUN_OUTPUT_DIR, process.cwd()];
let done = false;
for (const dir of targets) {
  if (dir && emit(dir)) {
    done = true;
    break;
  }
}
if (!done) {
  throw new Error("entry.txt: no writable output directory");
}
