export const WORDLAB_SCHEMA_VERSION = "wordlab.v1" as const;
export const WORDLAB_CONTENT_VERSION = "1.0.0" as const;
export const WORDLAB_PILOT_TARGET_COUNT = 30;
export const WORDLAB_PILOT_MAX_COST_USD = 2.0;
export const WORDLAB_TARGET_COST_PER_PACK_USD = 0.04;

/**
 * Per-sense public approval. A pack is anonymously visible only when senseId,
 * contentVersion, and pedagogical contentHash all match a row here.
 * Empty means nothing — including starters — is public until editorial binding.
 */
export type WordLabPublicApproval = {
  senseId: string;
  contentVersion: string;
  contentHash: string;
};

export const WORDLAB_PUBLIC_APPROVALS: readonly WordLabPublicApproval[] = [
  {
    senseId: "wl-facilitate-v-enable",
    contentVersion: "1.0.2",
    contentHash: "6c2cd2ddf39658a35faa40086ddf296cdb7b3d239e9fc2063f9a6ebc61117973",
  },
  {
    senseId: "wl-trigger-v-initiate",
    contentVersion: "1.0.2",
    contentHash: "3a87ee966aaf2086c53fe4c972c88900a9ebcda89b64deb651934267ec6b905a",
  },
  {
    senseId: "wl-precipitate-v-trigger",
    contentVersion: "1.0.0",
    contentHash: "b0f3383a202ac8b943f2ddc23c9b1c8b2957d885293368d5d247334703db277a",
  },
  {
    senseId: "wl-induce-v-bring",
    contentVersion: "1.0.1",
    contentHash: "329ae0e5c22dcd7ccfb29f64932c3cf98cdb2732ca5f9c1b55fececdf07d214e",
  },
  {
    senseId: "wl-disrupt-v-interrupt",
    contentVersion: "1.0.0",
    contentHash: "9f260d331ab2994e030e9445f17e524decd22eacd712e241786b92a5e585cba5",
  },
  {
    senseId: "wl-deteriorate-v-worsen",
    contentVersion: "1.0.1",
    contentHash: "e015ab409d574ea0aaf050dfc2bf6b3146a3b71707112bdc185ca04df21f03ac",
  },
  {
    senseId: "wl-diminish-v-reduce",
    contentVersion: "1.0.0",
    contentHash: "9b5b384340ce262d9236716a3c8e5f706ec9c4a4f2aa4b3bd184c3ea35da708e",
  },
  {
    senseId: "wl-proliferate-v-multiply",
    contentVersion: "1.0.0",
    contentHash: "d43873e94b34e6e3929e37ff7807046833ecfa23dd565c68ac3eda879e3e89b1",
  },
  {
    senseId: "wl-enhance-v-improve",
    contentVersion: "1.0.0",
    contentHash: "b22cd9888c39e4ddfe01e829c0a0b6ade95124b36f3c55b0bfd870a27b9e53da",
  },
  {
    senseId: "wl-foster-v-encourage",
    contentVersion: "1.0.0",
    contentHash: "9da99b9822e03a16f8168a092ff241b7105cbfd6de53b623299179fc0e89eb6a",
  },
  {
    senseId: "wl-mitigate-v-reduce",
    contentVersion: "1.0.1",
    contentHash: "c14f4e1eb729000f3293e4668ab251b1b29ce2edf08f6fb44703d17739fcde1d",
  },
  {
    senseId: "wl-exacerbate-v-worsen",
    contentVersion: "1.0.1",
    contentHash: "29bb6e4be7b35082ebb771af758ca7241f60fed7c5013148200bc40f7bafe82d",
  },
  {
    senseId: "wl-alleviate-v-ease",
    contentVersion: "1.0.0",
    contentHash: "e41f7f4142fa04988373c0b1965498037a0a16835f99169f02d280ec634668ff",
  },
  {
    senseId: "wl-ameliorate-v-improve",
    contentVersion: "1.0.0",
    contentHash: "7b2834507580f4da790127115e17e8eead7982d4b1874a8284302c5ee985c2cb",
  },
  {
    senseId: "wl-remedy-v-correct",
    contentVersion: "1.0.0",
    contentHash: "282f8dfbbd25834de5d1b416a4ee4ad3f35d5b2a3e177ea27d698a55ef1ecb92",
  },
  {
    senseId: "wl-undermine-v-weaken",
    contentVersion: "1.0.2",
    contentHash: "d3eae72ce26759d1b1ed9c76612dafab54efba2745b8fd9c71cdbc3744187b8b",
  },
  {
    senseId: "wl-erode-v-wear",
    contentVersion: "1.0.0",
    contentHash: "7a75f6dfe12c9599399980273a1613956fc151e191dd591e57654f25e2f068e1",
  },
  {
    senseId: "wl-jeopardize-v-endanger",
    contentVersion: "1.0.0",
    contentHash: "b0eee793954dc43427c7c631d6c56663539a1374e7aa0f482c799cfafd09c321",
  },
  {
    senseId: "wl-impede-v-hinder",
    contentVersion: "1.0.0",
    contentHash: "af4f509c5d89c11553ccf6c2fe3a96258dd0bcb06f5385b684cb49802d7b0e25",
  },
  {
    senseId: "wl-bolster-v-strengthen",
    contentVersion: "1.0.1",
    contentHash: "b05035f8e58980bde012fe8d23f09f6c78fac40d960a05e4b2c8a4040f0ff90f",
  },
  {
    senseId: "wl-scrutinize-v-examine",
    contentVersion: "1.0.2",
    contentHash: "6d363c194e3911edffbffa465233cabde6c9af90ba5627aa889e69e41f40ec7a",
  },
  {
    senseId: "wl-corroborate-v-confirm",
    contentVersion: "1.0.1",
    contentHash: "c1edeea8bd60acd055ad54a1d6db8eefc6a1791bce21573fe17cef48f92b8190",
  },
  {
    senseId: "wl-validate-v-confirm",
    contentVersion: "1.0.0",
    contentHash: "bf98b6aaeaee9558f34090be561a6a2acb9e57178778a541658b345093761e37",
  },
  {
    senseId: "wl-refute-v-disprove",
    contentVersion: "1.0.2",
    contentHash: "5f8f8f06caca1fc44a9b2ae0e3be881bf79384f3f498f9057d50950e8ddb1e79",
  },
  {
    senseId: "wl-reinforce-v-strengthen",
    contentVersion: "1.0.1",
    contentHash: "e3cf969525ae9957c9de8511216f4469e6c1f2b2d01164612fc91e0881f7c03c",
  },
  {
    senseId: "wl-elicit-v-draw",
    contentVersion: "1.0.0",
    contentHash: "f634dac2ded47f34952cf5ad01049704b7594b4ab9da654cb3fd743de81d5a5e",
  },
  {
    senseId: "wl-concede-v-admit",
    contentVersion: "1.0.1",
    contentHash: "0659f43d15d245110d19415d278221e58ba04d1277fcf75c417e9ef1a6657025",
  },
  {
    senseId: "wl-contend-v-assert",
    contentVersion: "1.0.2",
    contentHash: "043f881f2bbae347f17bfb480e21b8fcd2137a9e30db124ab289e6ca42c6f8d8",
  },
  {
    senseId: "wl-consensus-n-agreement",
    contentVersion: "1.0.0",
    contentHash: "d395ed1149181560ddb9b293a6e7c1666513ed957d377d15205a91dd3727512c",
  },
  {
    senseId: "wl-anomaly-n-deviation",
    contentVersion: "1.0.0",
    contentHash: "b95d0c2b7665dfa349c169ba23ecfaac77ceec6cedb875b7b31c3343089e3c7a",
  },
  {
    senseId: "wl-curb-v-restrain",
    contentVersion: "1.0.3",
    contentHash: "cd8df2e3051210e480c7286c834544d30c05b87e821730021234db0c3c8f53d2",
  },
  {
    senseId: "wl-allocate-v-distribute",
    contentVersion: "1.0.2",
    contentHash: "0fb5ae29d4e5ebdb2cae12b4e8ee144cd429e8988d994ced667c02f5c3947a63",
  },
  {
    senseId: "wl-inhibit-v-restrain",
    contentVersion: "1.0.1",
    contentHash: "632e3b8b65bdc335abc08c52ca05578acba98749ca2ce5fb2ed6df55559fcb11",
  },
  {
    senseId: "wl-suppress-v-restrain",
    contentVersion: "1.0.0",
    contentHash: "f0b8cb443bce757cbd09e53bfbc250d67f68e765b290d75cd23c5be619bfcd17",
  },
  {
    senseId: "wl-sustain-v-maintain",
    contentVersion: "1.0.0",
    contentHash: "f6ad7904aee61c2e7fe7e2a3a436fc486e8dec60ed958b9110dd0f75eac9d17a",
  },
  {
    senseId: "wl-prevail-v-persist",
    contentVersion: "1.0.0",
    contentHash: "4666f0f68c30730bd072f61ed4d18c85fac76dd75f42b5759d6e4740be876139",
  },
  {
    senseId: "wl-abolish-v-end",
    contentVersion: "1.0.0",
    contentHash: "dd7238022fb339db699752f4ecd4ef465582e99cbfcf730f83ef3e99f16a14b6",
  },
  {
    senseId: "wl-intervention-n-action",
    contentVersion: "1.0.2",
    contentHash: "d8edfd362244054194cfc0e5eb9c4ae7dc7fad530e3091e01b418802184f89aa",
  },
  {
    senseId: "wl-incentive-n-motivation",
    contentVersion: "1.0.0",
    contentHash: "23273d412e5e7309be8b347b58730af76288c7ac38c0bc3ba3679ef8c29e6273",
  },
  {
    senseId: "wl-precedent-n-example",
    contentVersion: "1.0.0",
    contentHash: "636678238f26d0abf943ddf2558f06554b7cd702ea7664af1a7a528591d62349",
  },
  {
    senseId: "wl-prevalence-n-widespread",
    contentVersion: "1.0.3",
    contentHash: "5c11ed2ec29ff6d472e5e064ee8a3766354d49e5ab453d8498e4279a560d920f",
  },
  {
    senseId: "wl-abundance-n-plenty",
    contentVersion: "1.0.2",
    contentHash: "904a81e3e9739aaaf466fd1e5f65cd9209d0e824f410dcb916e67917f9a498d5",
  },
  {
    senseId: "wl-scarcity-n-shortage",
    contentVersion: "1.0.0",
    contentHash: "55be05875440cbbca0a9c6a44e2b0c158d0da5214aa4977b9cc3a281ef0b4b3b",
  },
  {
    senseId: "wl-deficiency-n-lack",
    contentVersion: "1.0.2",
    contentHash: "44497f0a9215bc676f03ab8962f56d9a308b05ec24d3f6a5e9b735beabfaa367",
  },
  {
    senseId: "wl-surplus-n-excess",
    contentVersion: "1.0.2",
    contentHash: "6867d65f8464fabf18a0098524244952fadfea566bb0022c08cd3112f9371e6e",
  },
  {
    senseId: "wl-threshold-n-limit",
    contentVersion: "1.0.1",
    contentHash: "0850037dcd56391696387974c08055219c3f0aea6d4496946694aa7b206b07a5",
  },
  {
    senseId: "wl-fluctuation-n-variation",
    contentVersion: "1.0.1",
    contentHash: "743fe3eb68aaf5b9dbdd8e9dea538f4715ab7b9f75fa51dabefcddec6d527922",
  },
  {
    senseId: "wl-magnitude-n-scale",
    contentVersion: "1.0.0",
    contentHash: "4121d15526abf06afa79a875f22747f0aae91a743bcb39ff2eef2785418b2cf2",
  },
  {
    senseId: "wl-proximity-n-nearness",
    contentVersion: "1.0.0",
    contentHash: "4a3aebf2560f684988c5d148f83fe64aaf96eec2b24e820a194e0c17fedb449d",
  },
  {
    senseId: "wl-deterioration-n-decline",
    contentVersion: "1.0.0",
    contentHash: "a3e77c2b214cb5a5c858cfbe32b5ba3fa91d4825622159226863ff169ab5ba37",
  },
  {
    senseId: "wl-discrepancy-n-mismatch",
    contentVersion: "1.0.1",
    contentHash: "72c77715b452cc0381d963a32f61c327b565647d797b8482b824f32f87371127",
  },
  {
    senseId: "wl-disparity-n-inequality",
    contentVersion: "1.0.0",
    contentHash: "7ac2ba3d3d0792ef046d89d9065a9d4d3fcb434cff8deebbf169e5de740871be",
  },
  {
    senseId: "wl-controversy-n-dispute",
    contentVersion: "1.0.2",
    contentHash: "0f2bb2dcbabbb471fb203446a3112417792f921f6fe45f64450475dc93adbaba",
  },
  {
    senseId: "wl-ambiguity-n-uncertainty",
    contentVersion: "1.0.0",
    contentHash: "d52ea6dec0b28bbfdf67077bf87f0d59b4305df2151bcaa7336cdbecae0a4b8e",
  },
  {
    senseId: "wl-repercussion-n-consequence",
    contentVersion: "1.0.0",
    contentHash: "70070c9e2ad1e9d9d07f04b75fe7cd6a9eda79f98c1b73b51b13c88c0747f308",
  },
  {
    senseId: "wl-constraint-n-limit",
    contentVersion: "1.0.0",
    contentHash: "3bb6bd03ad285be4df2791a4cd234e0c483519fd4717bccf879e74147673c380",
  },
  {
    senseId: "wl-obstacle-n-barrier",
    contentVersion: "1.0.0",
    contentHash: "ed8ba9041ddaf21ccacb24df9b6d20cbf85f1b860cc59276b0c2ecfdc30d9414",
  },
  {
    senseId: "wl-prerequisite-n-requirement",
    contentVersion: "1.0.0",
    contentHash: "9d8a55a33e961ad6b06658e254f5e6abfd56db91f4fae0c8b30d7d60384c90df",
  },
  {
    senseId: "wl-vulnerability-n-exposure",
    contentVersion: "1.0.0",
    contentHash: "dfaf535af8cb5b2ccbd61ee0f68c5c1b6b4aa5ee5848c92b53a475873cfdc251",
  },
  {
    senseId: "wl-resilience-n-recovery",
    contentVersion: "1.0.0",
    contentHash: "656ab4309adf9674f2026d4c70fff83497efb206d3e119d7d18b8d1e421a6a35",
  },
  {
    senseId: "wl-ambiguous-adj-unclear",
    contentVersion: "1.0.2",
    contentHash: "eec0550f64736bef486f4ff387d2d29fb23e2af56c0287d9d93bd974f7b7d899",
  },
  {
    senseId: "wl-conclusive-adj-decisive",
    contentVersion: "1.0.1",
    contentHash: "7980cbb31247616f7b350e8ebecc34673f08dfb355e3c306f3a2b4b748b35c31",
  },
  {
    senseId: "wl-rigorous-adj-thorough",
    contentVersion: "1.0.1",
    contentHash: "12b19e069bc445d1e600fc18561656704757848b6b4ed1bc8807411c7d1552d9",
  },
  {
    senseId: "wl-stringent-adj-strict",
    contentVersion: "1.0.1",
    contentHash: "3b13cf13a9bdd214337ad7a99fa26205aef4392f715ae67af02a99a050f809f6",
  },
  {
    senseId: "wl-coherent-adj-consistent",
    contentVersion: "1.0.1",
    contentHash: "3b2ba48194925a08fb76e03eb8f0fbb1534b7a7b9c53b1a2fb81a9b674d88eae",
  },
  {
    senseId: "wl-comprehensive-adj-thorough",
    contentVersion: "1.0.0",
    contentHash: "90b1a7d8bd10a8b545fc0c99562dfffb3c49165fd2d5bea83978ccbeae48d74e",
  },
  {
    senseId: "wl-arbitrary-adj-random",
    contentVersion: "1.0.0",
    contentHash: "ba2c5c781c395eaed5965e328fceec224912708e7716b04b33c347c669f7229b",
  },
  {
    senseId: "wl-viable-adj-feasible",
    contentVersion: "1.0.3",
    contentHash: "4a1df09be6cffb7731c6019c934f94397c875a3a569d6cc1a946528978d0b311",
  },
  {
    senseId: "wl-feasible-adj-practical",
    contentVersion: "1.0.1",
    contentHash: "866b225206e539164c0c6fefd845eddc041a7a0d2486598e794c3c9e46057da2",
  },
  {
    senseId: "wl-compatible-adj-harmonious",
    contentVersion: "1.0.0",
    contentHash: "5c0d31cf318a9f3d8824f47ede51b0f18d939b41943a721e174bf40087fc2e48",
  },
  {
    senseId: "wl-detrimental-adj-harmful",
    contentVersion: "1.0.1",
    contentHash: "666b7a06d16451521f1c7df349a0a4a63c0bcce5ecbad61235c0666913abd0a7",
  },
  {
    senseId: "wl-adverse-adj-unfavorable",
    contentVersion: "1.0.0",
    contentHash: "5e273decc1a1d2b61abcdd1fb25d73bf38408a430c0c1eb65a97c17ec020cdf6",
  },
  {
    senseId: "wl-acute-adj-severe",
    contentVersion: "1.0.1",
    contentHash: "8b622388992d3b8477350191af412c64eef2885e635cb3c36abe52b07d83e718",
  },
  {
    senseId: "wl-susceptible-adj-vulnerable",
    contentVersion: "1.0.0",
    contentHash: "dc30d721a0a540b8fb653a41339506b6daeafaa269caa1a5cd1ba54871b00406",
  },
  {
    senseId: "wl-fragile-adj-delicate",
    contentVersion: "1.0.1",
    contentHash: "96f6ace638c1f93814a37d2382b9f1f37cb7f51b55982496307c7a9cce7d36ec",
  },
  {
    senseId: "wl-negligible-adj-minimal",
    contentVersion: "1.0.1",
    contentHash: "bd96ef58ba06508d7b58a87be8a82ea24eeb0b263d1687c2c2e5bc7cf5c80641",
  },
  {
    senseId: "wl-unprecedented-adj-novel",
    contentVersion: "1.0.1",
    contentHash: "f81c9f4439958269e7d69331f0c87b8fe06f3b593cf6298c4e5240729d24a187",
  },
  {
    senseId: "wl-ubiquitous-adj-everywhere",
    contentVersion: "1.0.1",
    contentHash: "b4914281eb88973df132fde57315ae6973351b5f0160b3ddd49daca5eb3556df",
  },
  {
    senseId: "wl-pervasive-adj-widespread",
    contentVersion: "1.0.0",
    contentHash: "a5536045c6cdffe33b93d104ad4ad352b614c935fb929c30c18d43c07376a36e",
  },
  {
    senseId: "wl-imminent-adj-impending",
    contentVersion: "1.0.0",
    contentHash: "3667c71179dd8a4c0472ff4d14a727eb2c0f2294219583e27928e150ae94a124",
  },
  {
    senseId: "wl-inadvertently-adv-unintentionally",
    contentVersion: "1.0.2",
    contentHash: "e1e7f86711fae8e5a951fa6ffcfdc93f238b04f455171b12ed433f50d77ac5da",
  },
  {
    senseId: "wl-substantially-adv-considerably",
    contentVersion: "1.0.1",
    contentHash: "5878a2ee12be741b5ff3a5a4119c0c98de40433a77be53de46c6ef465ab750f5",
  },
  {
    senseId: "wl-simultaneously-adv-concurrently",
    contentVersion: "1.0.2",
    contentHash: "88b381abdc0e4cf70c2f087f30ff029371844601a817eb91cf36e771f54f08f4",
  },
  {
    senseId: "wl-adversely-adv-unfavorably",
    contentVersion: "1.0.2",
    contentHash: "e0c85b4d8947399f8f0b75181e73254474de3003f2d1a7a28ef5969dfaae7cc8",
  },
  {
    senseId: "wl-predominantly-adv-mainly",
    contentVersion: "1.0.1",
    contentHash: "3c3094bc38091c1373dbdb8d73d59e20f65693c657b5f7f2d5bea0123ee8c69c",
  },
  {
    senseId: "wl-consistently-adv-steadily",
    contentVersion: "1.0.0",
    contentHash: "a531ff985a48e2666af6417b6ce4968626d7a2ed4377b87462b9706a6c047219",
  },
  {
    senseId: "wl-conversely-adv-opposite",
    contentVersion: "1.0.1",
    contentHash: "d9c22e0a0579442087a67f9a20da16eefb1b4974f7d861eb07eab928624b9faf",
  },
  {
    senseId: "wl-drastically-adv-severely",
    contentVersion: "1.0.0",
    contentHash: "6875469000d159a726ad3bb96ed2b913c63eadbb715740b9ad51031c1cbec226",
  },
  {
    senseId: "wl-exclusively-adv-solely",
    contentVersion: "1.0.0",
    contentHash: "3782d69b13fb834fec20d39aff83e0a8c2a4dca33edfcc614cec969a510a397f",
  },
  {
    senseId: "wl-inevitably-adv-unavoidably",
    contentVersion: "1.0.1",
    contentHash: "fb544ee412dfaa4c20c4c59dc003c34e8c905f5657648c45ccb945965641f5ae",
  },
  {
    senseId: "wl-account-for-mwe-explain",
    contentVersion: "1.0.3",
    contentHash: "42c3f54147f0cbe9503be70c1e05fdb212634761bd4beaf98aab883bfe7c06fd",
  },
  {
    senseId: "wl-account-for-mwe-constitute",
    contentVersion: "1.0.1",
    contentHash: "3e61c68bf7f98101783b92e5393dbbb817ff573d088d9653ae2f2e7c12038115",
  },
  {
    senseId: "wl-stem-from-mwe-originate",
    contentVersion: "1.0.1",
    contentHash: "b07dc5a83b0111359f92398aaf76de262f8243d371f9736ef2a101ffbefb603d",
  },
  {
    senseId: "wl-rule-out-mwe-exclude",
    contentVersion: "1.0.1",
    contentHash: "50a405b5d09ea199be1bef95bef2ccaa826506538f6536b184ec07d82e2190a7",
  },
  {
    senseId: "wl-cope-with-mwe-manage",
    contentVersion: "1.0.1",
    contentHash: "14e53f7e6c1efdae90d71f628c5b62510a2ed8981f60f2045004eb489927e2ef",
  },
  {
    senseId: "wl-bring-about-mwe-cause",
    contentVersion: "1.0.0",
    contentHash: "a9ebc6c79e914ccccb7fbd28ae6474e3163be705d7476a7fe103085ca204969d",
  },
  {
    senseId: "wl-give-rise-to-mwe-produce",
    contentVersion: "1.0.0",
    contentHash: "eab3ed5d1e1c17eef2beb5769e5c4a4612adae79e25cdbd05593d532dbb04d86",
  },
  {
    senseId: "wl-at-the-expense-of-mwe-sacrifice",
    contentVersion: "1.0.1",
    contentHash: "c37e1dfe44a824c8f39cc670eb21c51fe3cbdf1bf5434a138ea69f55dc13d443",
  },
  {
    senseId: "wl-in-light-of-mwe-considering",
    contentVersion: "1.0.0",
    contentHash: "668ef340ba47bda3e8432669a919d72572f70e071b54c56413bb9d5f76bdb03b",
  },
  {
    senseId: "wl-carry-out-mwe-conduct",
    contentVersion: "1.0.0",
    contentHash: "79a82a425b48f9a5b03e543076f91d7e527cabe7cd3ccde6d4906788ced1592e",
  },
];

export function isPubliclyApprovedPack(input: {
  senseId: string;
  contentVersion: string;
  contentHash: string;
}): boolean {
  return WORDLAB_PUBLIC_APPROVALS.some(
    (row) =>
      row.senseId === input.senseId &&
      row.contentVersion === input.contentVersion &&
      row.contentHash === input.contentHash,
  );
}

const TRUTHY = new Set(["1", "true", "on", "yes"]);

/**
 * Feature flag isolating WordLab from the rest of Outklas.
 * Server components/APIs read WORDLAB_ENABLED or NEXT_PUBLIC_WORDLAB_ENABLED;
 * client components read NEXT_PUBLIC_WORDLAB_ENABLED.
 */
export function isWordLabEnabled(env: Record<string, string | undefined> = process.env): boolean {
  const raw = env.WORDLAB_ENABLED ?? env.NEXT_PUBLIC_WORDLAB_ENABLED ?? "";
  return TRUTHY.has(raw.trim().toLowerCase());
}

export function isWordLabClientEnabled(): boolean {
  const raw = process.env.NEXT_PUBLIC_WORDLAB_ENABLED ?? "";
  return TRUTHY.has(raw.trim().toLowerCase());
}
