import { BadgePreset, defineConfig, tierPresets } from 'sponsorkit'


const past: BadgePreset = {
  avatar: {
    size: 20,
  },
  boxWidth: 22,
  boxHeight: 22,
  container: {
    sidePadding: 35,
  },
}

export default defineConfig({
  providers: [
    'patreon',
    'afdian',
  ],
  afdian: {
    exchangeRate: 5,  /* 5 yuan = 1 dollar */
  },

  outputDir: './static',
  formats: [ 'json', 'svg', 'png' ],

  tiers: [
    {
      title: 'Past Sponsors',
      monthlyDollars: -1,
      preset: past,
    },
    {
      title: 'Bakers',            /* Range: 0~4 */
      preset: past,
    },
    {
      title: 'Sponsors',          /* Range: 5~19 */
      monthlyDollars: 5,
      preset: tierPresets.xs,
    },
    {
      title: 'Bronze Sponsors',   /* Range: 20~99 */
      monthlyDollars: 20,
      preset: tierPresets.small,
    },
    {
      title: 'Silver Sponsors',   /* Range: 100~499 */
      monthlyDollars: 100,
      preset: tierPresets.base,
    },
    {
      title: 'Golden Sponsors',   /* Range: 500~1999 */
      monthlyDollars: 500,
      preset: tierPresets.medium,
    },
    {
      title: 'Platinum Sponsors', /* Range: 2000~9999 */
      monthlyDollars: 2000,
      preset: tierPresets.large,
    },
    {
      title: 'Diamond Sponsors',  /* Range: 10000~ */
      monthlyDollars: 10000,
      preset: tierPresets.xl,
    }
  ],

  renders: [
    {
      name: 'sponsors',
      width: 800,
      renderer: 'tiers'
    },
    {
      name: 'sponsors-wide',
      width: 1800,
      renderer: 'tiers'
    },
    {
      name: 'sponsors-part1',
      width: 800,
      renderer: 'tiers',
      filter: (sponsor) => sponsor.monthlyDollars >= 9.9
    },
    {
      name: 'sponsors-part2',
      width: 800,
      renderer: 'tiers',
      filter: (sponsor) => sponsor.monthlyDollars < 9.9 && sponsor.monthlyDollars >= 0
    },
    {
      name: 'sponsors-past',
      width: 800,
      renderer: 'tiers',
      filter: (sponsor) => sponsor.monthlyDollars < 0
    },
    {
      name: 'sponsors-circles',
      width: 1000,
      includePastSponsors: true,
      renderer: 'circles',
      circles: {
        radiusPast: 3
      }
    }
  ]
})
