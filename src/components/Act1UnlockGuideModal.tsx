import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { NavTab } from '../types/game';
import { COMPANION_NAME } from '../data/storyData';
import { CompanionSprite } from './GameArt';
import { MercenaryLogo } from './MercenaryLogo';
import {
  ContinentCrestLogo,
  GuideFeatureLogo,
  PixelArrowRight,
  PixelBrochureCompass,
  PixelWaxSeal,
} from './PixelGuideLogos';
import { SanctuaryTab } from './SanctuaryView';

interface Act1UnlockGuideModalProps {
  isTerravora?: boolean;
  onClose: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenSanctuaryTab?: (tab: SanctuaryTab) => void;
  onOpenClass?: () => void;
  onOpenMines?: () => void;
}

interface UnlockFeatureCard {
  id: string;
  stopNo: string;
  sectionTag: string;
  title: string;
  badge: string;
  desc: string;
  accentBorder: string;
  accentText: string;
  stampBg: string;
  ctaLabel: string;
  onSelect: () => void;
  icon: React.ReactNode;
}

export const Act1UnlockGuideModal: React.FC<Act1UnlockGuideModalProps> = ({
  isTerravora = false,
  onClose,
  onNavigateTab,
  onOpenSanctuaryTab,
  onOpenClass,
  onOpenMines,
}) => {
  const [edition, setEdition] = useState<'pelagos' | 'terravora'>(
    isTerravora ? 'terravora' : 'pelagos'
  );

  useEffect(() => {
    setEdition(isTerravora ? 'terravora' : 'pelagos');
  }, [isTerravora]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const showTerravora = edition === 'terravora';

  const pelagosFeatures: UnlockFeatureCard[] = [
    {
      id: 'world_map',
      stopNo: '01',
      sectionTag: 'SEA LANES & PORTS',
      title: 'The Pelagos Archipelago',
      badge: 'WORLD MAP',
      desc: 'Chart the sea lanes beyond Valenport. Reclaim fallen ports, fortify coastal towns, and rally garrisons against incoming raids.',
      accentBorder: 'border-[#0E7490]/55',
      accentText: 'text-[#0E5A6F]',
      stampBg: 'bg-[#0E7490]/10',
      ctaLabel: 'Open Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <GuideFeatureLogo featureId="world_map" size={24} />,
    },
    {
      id: 'directory',
      stopNo: '02',
      sectionTag: 'EXCURSIONS & TRIALS',
      title: 'Dungeons & Spire Trials',
      badge: 'TRIALS & REALMS',
      desc: 'Gather timber and stone in the Material Realms, test your build in regional trials, and ascend the Glass-Tide Cathedral.',
      accentBorder: 'border-[#B45309]/55',
      accentText: 'text-[#92400E]',
      stampBg: 'bg-[#B45309]/10',
      ctaLabel: 'Open Directory',
      onSelect: () => {
        onClose();
        onNavigateTab('arena');
      },
      icon: <GuideFeatureLogo featureId="directory" size={24} />,
    },
    {
      id: 'mercenaries',
      stopNo: '03',
      sectionTag: 'ROAD ADVISORY',
      title: 'Copper Seal Mercenaries',
      badge: 'BOUNTIES & AMBUSHES',
      desc: 'Rival bounty hunters prowl the Pelagos roads. Track them down for guild rewards and warband crests, or buy them off before they strike.',
      accentBorder: 'border-[#BE123C]/55',
      accentText: 'text-[#9F1239]',
      stampBg: 'bg-[#BE123C]/10',
      ctaLabel: 'View Bounties',
      onSelect: () => {
        onClose();
        onNavigateTab('mercenaries');
      },
      icon: (
        <MercenaryLogo
          sealId="copper_1"
          weaponStyle="halberd"
          crestPrimary="#E11D48"
          crestAccent="#FBBF24"
          discovered
          size={24}
        />
      ),
    },
    {
      id: 'familiars',
      stopNo: '04',
      sectionTag: 'SANCTUARY GROVE',
      title: 'Companion Spirit Grove',
      badge: 'SANCTUARY · GROVE',
      desc: 'Hatch wild Spirit Eggs in the Sanctuary, deepen your bond with loyal companions, and awaken passive combat talents.',
      accentBorder: 'border-[#047857]/55',
      accentText: 'text-[#065F46]',
      stampBg: 'bg-[#047857]/10',
      ctaLabel: 'Hatch Eggs',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('familiar');
        else onNavigateTab('sanctuary');
      },
      icon: <GuideFeatureLogo featureId="familiars" size={24} />,
    },
    {
      id: 'fortune_chest',
      stopNo: '05',
      sectionTag: 'HARBOR TREASURY',
      title: 'Valenport Fortune Vault',
      badge: 'HARBOR TREASURE',
      desc: 'Unlock Guild Chests with Fortune Keys or harbor gold for Pelagos arms, crafting ores, and rare Relics.',
      accentBorder: 'border-[#A16207]/60',
      accentText: 'text-[#854D0E]',
      stampBg: 'bg-[#CA8A04]/12',
      ctaLabel: 'Open Chests',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('camp');
        else onNavigateTab('sanctuary');
      },
      icon: <GuideFeatureLogo featureId="fortune_chest" size={24} />,
    },
    {
      id: 'order',
      stopNo: '06',
      sectionTag: 'CIPHER DOSSIER',
      title: 'The Abyssal Order',
      badge: 'SHADOW NETWORK',
      desc: 'Stolen sea charts point to commanders orchestrating the siege from the shadows. Follow their trail across the islands to unmask them.',
      accentBorder: 'border-[#7E22CE]/55',
      accentText: 'text-[#6B21A8]',
      stampBg: 'bg-[#7E22CE]/10',
      ctaLabel: 'Inspect Order',
      onSelect: () => {
        onClose();
        onNavigateTab('order');
      },
      icon: <GuideFeatureLogo featureId="order" size={24} />,
    },
    {
      id: 'faction_wars',
      stopNo: '07',
      sectionTag: 'GARRISON DEFENSE',
      title: 'Faction Wars (Cities & Capitals)',
      badge: 'WORLD MAP · WAR',
      desc: 'After capturing 2 settlements, rival factions can declare war on your cities. Enact balancing War Decrees, rally T1–T3 troops, and fight 5 live multi-wave engagements.',
      accentBorder: 'border-[#B91C1C]/55',
      accentText: 'text-[#991B1B]',
      stampBg: 'bg-[#B91C1C]/10',
      ctaLabel: 'Open War Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <GuideFeatureLogo featureId="faction_wars" size={24} />,
    },
    {
      id: 'reputation_harbour',
      stopNo: '08',
      sectionTag: 'EXCHANGE PRIVILEGES',
      title: 'Reputation & Crystal Auction',
      badge: 'REPUTATION · AUCTION',
      desc: 'Build standing across liberated lands for milestone rewards and vendor discounts in Reputation. Clear the Act I Finale to unlock the Crystal Auction House for player-to-player Act II Late Legendary+ gear trading.',
      accentBorder: 'border-[#0369A1]/55',
      accentText: 'text-[#075985]',
      stampBg: 'bg-[#0369A1]/10',
      ctaLabel: 'View Reputation',
      onSelect: () => {
        onClose();
        onNavigateTab('reputation');
      },
      icon: <GuideFeatureLogo featureId="reputation_harbour" size={24} />,
    },
    {
      id: 'outposts_dispatches',
      stopNo: '09',
      sectionTag: 'FRONTIER PATROLS',
      title: 'Outposts, Convoys & Town Sieges',
      badge: 'WORLD MAP · OUTPOSTS',
      desc: 'Open Outposts on the World Map to claim roving corsair or shipwreck encounters, send idle troops on timed dispatches, and repel town raids for permanent regional bonuses.',
      accentBorder: 'border-[#B45309]/55',
      accentText: 'text-[#92400E]',
      stampBg: 'bg-[#D97706]/12',
      ctaLabel: 'Go to Outposts',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <GuideFeatureLogo featureId="outposts_dispatches" size={24} />,
    },
    {
      id: 'combat_and_sanctuary',
      stopNo: '10',
      sectionTag: 'COMBAT ETIQUETTE',
      title: 'Stagger, Parry & Sanctuary Altar',
      badge: 'COMBAT · GACHA',
      desc: 'Exploit boss elemental weaknesses to fill the Stagger bar, guard telegraphed hits to Parry counter, and visit Sanctuary for Prayer Odds, Relics Wishlist, and Familiar Evolutions.',
      accentBorder: 'border-[#3F6212]/55',
      accentText: 'text-[#365314]',
      stampBg: 'bg-[#4D7C0F]/10',
      ctaLabel: 'Open Sanctuary',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('prayer');
        else onNavigateTab('sanctuary');
      },
      icon: <GuideFeatureLogo featureId="combat_and_sanctuary" size={24} />,
    },
  ];

  const terravoraFeatures: UnlockFeatureCard[] = [
    {
      id: 'terra_world_map',
      stopNo: '01',
      sectionTag: 'MESA OVERLAND ROUTE',
      title: 'Terravora Canyons, Bridges & Outposts',
      badge: 'WORLD MAP · ACT II',
      desc: 'Sail across Amberfin Strait to Terracotta Landing and march to Split Mesa Crag. Repair collapsed gorge bridges, claim Earth shrines, and repel Earth Faction Wars.',
      accentBorder: 'border-[#B45309]/60',
      accentText: 'text-[#9A3412]',
      stampBg: 'bg-[#D97706]/12',
      ctaLabel: 'Open Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <GuideFeatureLogo featureId="terra_world_map" size={24} />,
    },
    {
      id: 'terra_ascension',
      stopNo: '02',
      sectionTag: 'CALLING SHRINES',
      title: 'Class Ascension (Knight · Assassin · Cleric · Sorcerer)',
      badge: 'HERO · ASCENSION',
      desc: 'Awaken your Act II specialization at Lv.30+! Unlock Knight Guard-Parry Aegis, Assassin REND! amplification, Sorcerer elemental Resonance, or Cleric Sanctuary cleansing.',
      accentBorder: 'border-[#C2410C]/60',
      accentText: 'text-[#9A3412]',
      stampBg: 'bg-[#EA580C]/10',
      ctaLabel: 'Open Class',
      onSelect: () => {
        onClose();
        if (onOpenClass) onOpenClass();
        else onNavigateTab('character');
      },
      icon: <GuideFeatureLogo featureId="terra_ascension" size={24} />,
    },
    {
      id: 'terra_ranks',
      stopNo: '03',
      sectionTag: 'GUILD STANDING',
      title: 'Rank Promotions (Lv.35–75) & Earth Minerals',
      badge: 'PROGRESSION · RANKS',
      desc: 'Break past the Lv.30 Act I cap using Ochre Shards, Ironroot Amber, Slag-Quartz, and Basalt Cores harvested across Terravora stages and Deep Mines to promote up to Lv.75.',
      accentBorder: 'border-[#3F6212]/60',
      accentText: 'text-[#365314]',
      stampBg: 'bg-[#4D7C0F]/10',
      ctaLabel: 'View Hero',
      onSelect: () => {
        onClose();
        onNavigateTab('character');
      },
      icon: <GuideFeatureLogo featureId="terra_ranks" size={24} />,
    },
    {
      id: 'terra_deep_mines',
      stopNo: '04',
      sectionTag: 'SUBTERRANEAN TOUR',
      title: 'Terravora Deep Mines (100 Sub-Floors)',
      badge: 'ENDURANCE · MINES',
      desc: 'Descend 100 endless sub-floors beneath Iron Bastion for Ochre Shards, Ironroot Amber, Slag-Quartz, Basalt Cores, Lockstones, Reroll Crystals, and stacked Floor Blessings.',
      accentBorder: 'border-[#A16207]/60',
      accentText: 'text-[#854D0E]',
      stampBg: 'bg-[#CA8A04]/12',
      ctaLabel: 'Open Mines',
      onSelect: () => {
        onClose();
        if (onOpenMines) onOpenMines();
        else onNavigateTab('arena');
      },
      icon: <GuideFeatureLogo featureId="terra_deep_mines" size={24} />,
    },
    {
      id: 'terra_gear_gems',
      stopNo: '05',
      sectionTag: 'SUNFORGE ARTISANS',
      title: 'Tier 2/3 Forging, Mythic 4pc Sets & Rerolls',
      badge: 'GEAR · SETS & REROLL',
      desc: 'Forge Tier 2 Ironvein and Tier 3 Mythic sets (Solar-Eclipse, Sunforged Titan), awaken Mythic 4pc set bonuses, and customize substats using Lockstones & Reroll Crystals.',
      accentBorder: 'border-[#BE123C]/55',
      accentText: 'text-[#9F1239]',
      stampBg: 'bg-[#BE123C]/10',
      ctaLabel: 'Inspect Gear',
      onSelect: () => {
        onClose();
        onNavigateTab('character');
      },
      icon: <GuideFeatureLogo featureId="terra_gear_gems" size={24} />,
    },
    {
      id: 'terra_cauldron_troops',
      stopNo: '06',
      sectionTag: 'TOWN PROVISIONS',
      title: 'Earthhearth Cauldron & T2/T3 War Barracks',
      badge: 'TOWN · BREW & BARRACKS',
      desc: 'Collect Amberleaf and Emberroot herbs across Terravora to brew Cauldron Potions & Feast Blessings in Town, and train Tier 2 & Tier 3 troops for garrisons and Faction Wars.',
      accentBorder: 'border-[#0F766E]/55',
      accentText: 'text-[#115E59]',
      stampBg: 'bg-[#0F766E]/10',
      ctaLabel: 'Open Town',
      onSelect: () => {
        onClose();
        onNavigateTab('settlement');
      },
      icon: <GuideFeatureLogo featureId="terra_cauldron_troops" size={24} />,
    },
    {
      id: 'terra_combat_mastery',
      stopNo: '07',
      sectionTag: 'ARENA TACTICS',
      title: 'Elemental Combos, Stagger Breaks & Guard Parry',
      badge: 'COMBAT · MASTERY',
      desc: 'Trigger MELT, OVERLOAD, SHATTER, VAPORIZE, and REND! reactions for massive burst & Stagger gauges, exploit Earth/Void boss weaknesses, and time Guard-Parry counters.',
      accentBorder: 'border-[#0E7490]/55',
      accentText: 'text-[#0E5A6F]',
      stampBg: 'bg-[#0E7490]/10',
      ctaLabel: 'Enter Battle',
      onSelect: () => {
        onClose();
        onNavigateTab('portal');
      },
      icon: <GuideFeatureLogo featureId="terra_combat_mastery" size={24} />,
    },
    {
      id: 'terra_sanctuary',
      stopNo: '08',
      sectionTag: 'SANCTUARY PILGRIMAGE',
      title: 'Special Prayer Altar & Terravora Relic Vault',
      badge: 'SANCTUARY · ALTAR & VAULT',
      desc: 'Channel Special Prayer Seals for targeted Ascension skills and rarity evolutions, unlock Relic Slots 4–5 (up to Lv.5 Resonance), set Wishlist priorities, and awaken 5★ Terravora Relics.',
      accentBorder: 'border-[#047857]/55',
      accentText: 'text-[#065F46]',
      stampBg: 'bg-[#047857]/10',
      ctaLabel: 'Open Sanctuary',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('prayer');
        else onNavigateTab('sanctuary');
      },
      icon: <GuideFeatureLogo featureId="terra_sanctuary" size={24} />,
    },
    {
      id: 'terra_rep_trade',
      stopNo: '09',
      sectionTag: 'CARAVAN & AUCTION',
      title: 'Terravora Standing & Auction Exchange',
      badge: 'REPUTATION · AUCTION',
      desc: 'Raise Terravora continent reputation for regional vendor discounts and milestone caches, and trade Act II Late Legendary+ gear with other players for Crystals in the Auction House.',
      accentBorder: 'border-[#0369A1]/55',
      accentText: 'text-[#075985]',
      stampBg: 'bg-[#0369A1]/10',
      ctaLabel: 'View Standing',
      onSelect: () => {
        onClose();
        onNavigateTab('reputation');
      },
      icon: <GuideFeatureLogo featureId="terra_rep_trade" size={24} />,
    },
    {
      id: 'terra_bounties_order',
      stopNo: '10',
      sectionTag: 'WANTED & CIPHERS',
      title: 'Silver/Gold Mercenaries & Abyssal Order',
      badge: 'BOUNTIES · CIPHER',
      desc: 'Confront Silver & Gold Seal Mercenaries prowling Terravora caravan trails, claim high-rank bounty rewards, and decode Order ciphers leading straight to General Bramok.',
      accentBorder: 'border-[#7E22CE]/55',
      accentText: 'text-[#6B21A8]',
      stampBg: 'bg-[#7E22CE]/10',
      ctaLabel: 'Inspect Order',
      onSelect: () => {
        onClose();
        onNavigateTab('order');
      },
      icon: (
        <MercenaryLogo
          sealId="iron_2"
          weaponStyle="blade"
          crestPrimary="#D97706"
          crestAccent="#38BDF8"
          discovered
          size={24}
        />
      ),
    },
    {
      id: 'terra_coop_dungeons',
      stopNo: '11',
      sectionTag: 'RAID EXPEDITIONS',
      title: 'Solo & Co-op Terravora Dungeons',
      badge: 'DIRECTORY · CO-OP',
      desc: 'Challenge Solo or 4-Player Co-op Terravora Dungeons (Sun-Stone Pyramid, Jade Fault Sanctum, Obsidian Sunforge Core on Normal/Hard/Insane) to farm Legendary & Mythic gear sets.',
      accentBorder: 'border-[#6D28D9]/55',
      accentText: 'text-[#5B21B6]',
      stampBg: 'bg-[#6D28D9]/10',
      ctaLabel: 'Open Directory',
      onSelect: () => {
        onClose();
        onNavigateTab('arena');
      },
      icon: <GuideFeatureLogo featureId="terra_coop_dungeons" size={24} />,
    },
  ];

  const features = showTerravora ? terravoraFeatures : pelagosFeatures;
  const leftColumn = features.filter((_, i) => i % 2 === 0);
  const rightColumn = features.filter((_, i) => i % 2 === 1);

  const renderBrochureStop = (feat: UnlockFeatureCard) => (
    <div
      key={feat.id}
      className={`rounded-xl bg-[#FAF1DA] border-2 ${feat.accentBorder} p-2.5 sm:p-3 flex flex-col justify-between gap-2 shadow-[0_2px_0_rgba(43,29,18,0.18)]`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-1.5 pb-1.5 border-b border-dashed border-[#8C6D46]/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#161B26] border-2 border-[#2B1D12] flex items-center justify-center shrink-0 shadow-sm">
              {feat.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className={`text-[8px] font-extrabold font-pixel px-1.5 py-0.5 rounded border border-current/25 ${feat.stampBg} ${feat.accentText}`}
                >
                  STOP {feat.stopNo} · {feat.sectionTag}
                </span>
              </div>
              <h3 className="text-xs font-extrabold text-[#1E130B] leading-snug break-words mt-0.5">
                {feat.title}
              </h3>
            </div>
          </div>
        </div>
        <p className="text-[11px] text-[#3F2A1A] leading-relaxed">{feat.desc}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className={`text-[9px] font-extrabold font-pixel uppercase ${feat.accentText}`}>
          {feat.badge}
        </span>
        <button
          type="button"
          onClick={feat.onSelect}
          className="pixel-btn px-2.5 py-1 rounded-lg bg-[#2B1D12] hover:bg-[#3F2B1B] border border-[#0B0E14] text-[10px] font-extrabold text-[#FCEFC7] inline-flex items-center gap-1.5 shrink-0"
        >
          <span>{feat.ctaLabel}</span>
          <PixelArrowRight color="#FBBF24" size={8} />
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[85] bg-black/80 flex items-center justify-center p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-[#EFE0BE] border-2 border-[#0B0E14] pixel-panel text-[#1E130B] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Travel Brochure Masthead Ribbon */}
        <div
          className={`px-3 sm:px-4 py-1.5 border-b-2 border-[#0B0E14] flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-extrabold font-pixel tracking-wider uppercase ${
            showTerravora
              ? 'bg-[#7C2D12] text-[#FDE68A]'
              : 'bg-[#0E4D64] text-[#E0F2FE]'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            <PixelBrochureCompass size={14} />
            <span className="truncate">
              Royal Astralis Cartography Guild · Illustrated Travel Brochure
            </span>
          </span>
          <span className="shrink-0 opacity-90">
            {showTerravora ? 'EDITION II · CANYON PASS' : 'EDITION I · SEA CHARTS'}
          </span>
        </div>

        {/* Folded Brochure Cover Header */}
        <div
          className={`px-4 py-3 border-b-2 border-[#2B1D12] flex items-center justify-between gap-3 ${
            showTerravora
              ? 'bg-gradient-to-r from-[#E8CFA1] via-[#F4E6C8] to-[#E6C594]'
              : 'bg-gradient-to-r from-[#DFDFC7] via-[#F4ECD6] to-[#D4E4E2]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <ContinentCrestLogo
              continent={showTerravora ? 'terravora' : 'pelagos'}
              size={44}
            />
            <div className="min-w-0">
              <div
                className={`text-[9px] sm:text-[10px] font-extrabold font-pixel uppercase tracking-wider ${
                  showTerravora ? 'text-[#9A3412]' : 'text-[#0E5A6F]'
                }`}
              >
                {showTerravora
                  ? 'Frontier Visitor’s Pamphlet · Terravora Unlocked'
                  : 'Archipelago Visitor’s Pamphlet · Valenport Saved'}
              </div>
              <h2 className="text-sm sm:text-lg font-extrabold font-pixel text-[#1B110A] leading-tight">
                {showTerravora
                  ? 'Explore Terravora · Travel Guide'
                  : 'Visit the Pelagos Isles · Travel Guide'}
              </h2>
              <p className="text-[10px] sm:text-[11px] text-[#543924] font-semibold">
                {showTerravora
                  ? 'Canyon routes, Ascension shrines, Sunforge workshops & Deep Mine itineraries'
                  : 'Sea lanes, island realms, sanctuary groves & harbor merchant directories'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex flex-col items-center">
              <PixelWaxSeal
                tone={showTerravora ? 'amber' : 'crimson'}
                status="stamped"
                size={30}
              />
              <span className="text-[7px] font-extrabold font-pixel uppercase tracking-wider text-[#5A3D28] mt-0.5">
                {showTerravora ? 'FRONTIER PASS' : 'PORT VISA'}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={showTerravora ? 'Close Terravora Guide' : 'Close Pelagos Guide'}
              className="w-8 h-8 rounded-lg bg-[#2B1D12] border border-[#0B0E14] flex items-center justify-center text-[#FDE68A] hover:bg-[#3E2A1A] shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional Brochure Volume Switcher (Only visible once Act II / Terravora is unlocked) */}
        {isTerravora && (
          <div className="px-4 py-1.5 bg-[#E4CFA6] border-b border-[#8C6D46]/50 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[10px] font-extrabold font-pixel text-[#4A321F] uppercase">
              Select Brochure Volume:
            </span>
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEdition('pelagos')}
                className={`px-2.5 py-1 rounded-lg border text-[10px] font-extrabold font-pixel inline-flex items-center gap-1.5 transition ${
                  edition === 'pelagos'
                    ? 'bg-[#0E4D64] border-[#0B0E14] text-[#E0F2FE] shadow'
                    : 'bg-[#FAF1DA] border-[#8C6D46]/60 text-[#3F2A1A] hover:bg-[#FFF7E6]'
                }`}
              >
                <ContinentCrestLogo continent="pelagos" size={14} framed={false} />
                <span>Pelagos Isles</span>
              </button>
              <button
                type="button"
                onClick={() => setEdition('terravora')}
                className={`px-2.5 py-1 rounded-lg border text-[10px] font-extrabold font-pixel inline-flex items-center gap-1.5 transition ${
                  edition === 'terravora'
                    ? 'bg-[#9A3412] border-[#0B0E14] text-[#FEF3C7] shadow'
                    : 'bg-[#FAF1DA] border-[#8C6D46]/60 text-[#3F2A1A] hover:bg-[#FFF7E6]'
                }`}
              >
                <ContinentCrestLogo continent="terravora" size={14} framed={false} />
                <span>Terravora Frontier</span>
              </button>
            </div>
          </div>
        )}

        {/* Companion Travel Postcard Flap */}
        <div className="px-4 py-2.5 bg-[#E8D5AF] border-b-2 border-dashed border-[#8C6D46]/65 flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-[#161B26] border-2 border-[#2B1D12] flex items-center justify-center shrink-0">
            <CompanionSprite size={38} lanternTone={showTerravora ? 'amber' : 'cyan'} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[9px] font-extrabold font-pixel uppercase tracking-wider text-[#6B4423]">
              <span>TRAVELER’S DISPATCH · FROM {COMPANION_NAME}</span>
            </div>
            <p className="text-xs text-[#2B1D12] leading-relaxed font-medium">
              {showTerravora
                ? '“The Eastern Storm-Wall has shattered! Across Amberfin Strait rise sandstone canyons, Sunforged dungeons, your Class Ascension shrines, and darker Chaos tremors stirring beneath Split Mesa.”'
                : '“Valenport’s sea-chains held, and the harbor lanterns are burning bright again! Beyond the breakwater waits all of Pelagos: fallen ports to reclaim, rival hunters on the road, and old vaults ready to be opened.”'}
            </p>
          </div>
        </div>

        {/* Bi-Fold Travel Brochure Inside Spread (Dashed Center Crease on md+) */}
        <div className="p-3.5 overflow-y-auto bg-[#EFE0BE] grid grid-cols-1 md:grid-cols-2 gap-3 relative">
          <div className="flex flex-col gap-2.5 md:pr-2 md:border-r-2 md:border-dashed md:border-[#8C6D46]/50">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-[#8C6D46]/40 text-[9px] font-extrabold font-pixel uppercase tracking-wider text-[#5A3D28]">
              <span>LEFT FOLIO · ROUTES &amp; ATTRACTIONS</span>
              <span>PG. 1</span>
            </div>
            {leftColumn.map(renderBrochureStop)}
          </div>

          <div className="flex flex-col gap-2.5 md:pl-1">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-[#8C6D46]/40 text-[9px] font-extrabold font-pixel uppercase tracking-wider text-[#5A3D28]">
              <span>RIGHT FOLIO · GUILD &amp; PROVISIONING</span>
              <span>PG. 2</span>
            </div>
            {rightColumn.map(renderBrochureStop)}
          </div>
        </div>

        {/* Brochure Back-Cover Footer */}
        <div className="px-4 py-2.5 bg-[#E2CCA2] border-t-2 border-[#2B1D12] flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-[11px] font-bold text-[#3F2A1A]">
            <PixelBrochureCompass size={16} />
            <span>Revisit this Travel Brochure anytime from the Chronicle or Town.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-4 py-2 rounded-xl bg-[#B9D86A] hover:brightness-105 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel whitespace-nowrap"
          >
            {showTerravora ? 'March into Terravora' : 'Set Sail for Pelagos'}
          </button>
        </div>
      </div>
    </div>
  );
};
