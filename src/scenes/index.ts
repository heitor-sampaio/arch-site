import { ReplyScene } from './ReplyScene'
import { FlowsScene } from './FlowsScene'
import { DocsScene } from './DocsScene'
import { SyncScene } from './SyncScene'

/** Uma cena por serviço, na mesma ordem de content.services.items. */
export const SCENES = [ReplyScene, FlowsScene, DocsScene, SyncScene]
