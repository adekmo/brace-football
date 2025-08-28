import TeamsClient from "@/components/TeamsClient";

const TeamsPage = async ({params}: { params: Promise<{ leagueId: string }> }) => {
    const { leagueId } = await params; // ✅ unwrap Promise params
    return <TeamsClient leagueId={leagueId} />;
}

export default TeamsPage