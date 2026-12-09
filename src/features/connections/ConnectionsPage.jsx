import { useDispatch, useSelector } from "react-redux";
import { API_ENDPOINTS } from "@/lib/constants";
import { addConnections } from "./connectionSlice";
import { useCallback } from "react";
import MemberCard from "@/components/shared/MemberCard";
import PageState from "@/components/shared/PageState";
import useApiList from "@/hooks/useApiList";
import { EYEBROW_CLASSES } from "@/lib/uiClasses";

const getConnectionPeer = (connection, currentUserId) => {
  if (connection.senderId?._id === currentUserId) return connection.receiverId;
  if (connection.receiverId?._id === currentUserId) return connection.senderId;
  return connection.senderId || connection.receiverId || connection;
};

const ConnectionsPage = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections.connections);
  const currentUserId = useSelector((store) => store.user.user?._id);
  const updateConnections = useCallback(
    (data) => dispatch(addConnections(data)),
    [dispatch],
  );
  const { loading, error, retry } = useApiList(
    API_ENDPOINTS.connections,
    updateConnections,
    "Your connections could not be loaded. Please try again.",
  );

  return (
    <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-[54px] sm:px-6 max-[680px]:py-[38px]">
      <section className="mb-[38px] flex items-end justify-between gap-6 max-[680px]:mb-7 max-[680px]:items-start max-[680px]:flex-col">
        <div>
          <p className={EYEBROW_CLASSES}>Your growing circle</p>
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-.065em] text-[var(--ink)] max-[680px]:text-[2.25rem]">Connections that spark ideas.</h1>
          <p className="mt-[11px] text-[.94rem] text-[var(--muted)]">People you’ve connected with, all in one place.</p>
        </div>
      </section>
      {loading || error || connections.length === 0 ? (
        <PageState
          loading={loading}
          error={error}
          emptyTitle="Your circle is just getting started"
          emptyDescription="Explore your feed and send a connection request to meet your first collaborator."
          onRetry={retry}
        />
      ) : null}
      {!loading && !error && connections.length > 0 && (
        <section className="grid grid-cols-1 justify-items-center gap-5 md:grid-cols-2 xl:grid-cols-3" aria-label="Your connections">
          {connections.map((connection) => {
            const peer = getConnectionPeer(connection, currentUserId);
            return (
              <MemberCard
                key={connection._id || peer?._id}
                user={peer}
                meta="Connected"
              />
            );
          })}
        </section>
      )}
    </main>
  );
};

export default ConnectionsPage;
