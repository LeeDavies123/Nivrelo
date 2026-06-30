#!/usr/bin/env node
/**
 * NIVRELO — Agent Portrait Processor
 * Downloads portraits from Google Drive and converts to WebP at 3 sizes
 *
 * Usage: node scripts/process-portraits.js
 * Requires: sharp  (npm install -g sharp-cli)
 *           gdown  (pip install gdown) OR manual download
 *
 * MANUAL PROCESS (recommended for first run):
 * 1. Download all 16 PNGs from Google Drive folder
 *    https://drive.google.com/drive/folders/1QJxhdAYGP_b4SdVxiGh_zh2H5CqUub3B
 * 2. Place all PNGs in: scripts/portraits-raw/
 * 3. Run: node scripts/process-portraits.js
 * 4. Processed WebP files appear in: public/agents/
 */

const sharp = require('sharp')
const fs    = require('fs')
const path  = require('path')

const INPUT_DIR  = path.join(__dirname, 'portraits-raw')
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'agents')

const SIZES = [
  { suffix: 'full',  size: 800, quality: 85 },
  { suffix: 'card',  size: 200, quality: 85 },
  { suffix: 'thumb', size: 80,  quality: 90 },
]

// Agent name → filename mapping (handles the Ivan/Cora rename)
const AGENTS = [
  { name: 'Rachel',  input: 'Rachel.png' },
  { name: 'Archer',  input: 'Archer.png' },
  { name: 'Blake',   input: 'Blake.png'  },
  { name: 'Quinn',   input: 'Quinn.png'  },
  { name: 'Lexi',    input: 'Lexi.png'   },
  { name: 'Maya',    input: 'Maya.png'   },
  { name: 'Felix',   input: 'Felix.png'  },
  { name: 'Darcy',   input: 'Darcy.png'  },
  { name: 'Bex',     input: 'Bex.png'    },
  { name: 'Casey',   input: 'Casey.png'  },
  { name: 'Ivan',    input: 'Ivan.png'   }, // ← was Cora.png — rename first
  { name: 'Chirag',  input: 'Chirag.png' },
  { name: 'Preston', input: 'Preston.png'},
  { name: 'Prue',    input: 'Prue.png'   },
  { name: 'Sienna',  input: 'Sienna.png' },
  { name: 'Ulric',   input: 'Ulric.png'  },
]

async function processPortraits() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  let processed = 0
  let failed    = 0

  for (const agent of AGENTS) {
    const inputPath = path.join(INPUT_DIR, agent.input)

    if (!fs.existsSync(inputPath)) {
      console.warn(`⚠  Missing: ${agent.input} — skipping ${agent.name}`)
      failed++
      continue
    }

    for (const { suffix, size, quality } of SIZES) {
      const outputName = `${agent.name.toLowerCase()}-${suffix}.webp`
      const outputPath = path.join(OUTPUT_DIR, outputName)

      try {
        await sharp(inputPath)
          .resize(size, size, { fit: 'cover', position: 'face' })
          .webp({ quality })
          .toFile(outputPath)

        const stat  = fs.statSync(outputPath)
        const sizeKB = Math.round(stat.size / 1024)
        console.log(`✓  ${outputName} (${sizeKB}KB)`)
      } catch (err) {
        console.error(`✗  Failed: ${outputName}`, err.message)
        failed++
      }
    }

    processed++
  }

  console.log('\n─────────────────────────────')
  console.log(`Processed: ${processed} agents (${processed * 3} files)`)
  if (failed > 0) console.warn(`Failed:    ${failed} issues — check warnings above`)
  console.log(`Output:    ${OUTPUT_DIR}`)
}

processPortraits().catch(console.error)
