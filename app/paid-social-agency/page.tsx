import { TopicPage, topicMetadata } from "@/components/location/topic-page"
import { getTopic } from "@/lib/topics"

const topic = getTopic("paid-social-agency")!

export const metadata = topicMetadata(topic)

export default function Page() {
  return <TopicPage topic={topic} />
}
