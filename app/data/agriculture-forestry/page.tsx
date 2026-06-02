import dataAg from '@/content/data-agriculture.json'
import DataPageLayout from '@/components/DataPageLayout'

const commodityColors = {
  beef: '#5c5c2e',
  palmOil: '#cc3333',
  timber: '#3B6D11',
  pulpPaper: '#e87722',
  rubber: '#0f6e56',
  soy: '#d4a017',
}

export default function AgricultureForestryPage() {
  return (
    <DataPageLayout
      title="AGRICULTURE & FORESTRY"
      sector="agriculture"
      data={dataAg}
      commodityColors={commodityColors}
      downloadId="1"
    />
  )
}
