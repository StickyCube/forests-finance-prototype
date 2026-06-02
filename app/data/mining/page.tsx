import dataMining from '@/content/data-mining.json'
import DataPageLayout from '@/components/DataPageLayout'

const commodityColors = {
  copper: '#e87722',
  lithium: '#0f6e56',
  cobalt: '#cc3333',
  nickel: '#3B6D11',
  gold: '#d4a017',
}

export default function MiningPage() {
  return (
    <DataPageLayout
      title="MINING"
      sector="mining"
      data={dataMining}
      commodityColors={commodityColors}
      downloadId="2"
    />
  )
}
