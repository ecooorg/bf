const directCandidateSources=directLeads.map(lead=>({title:lead.title,url:lead.url,snippet:lead.snippet,sourceId:lead.sourceId}));
    const providerCandidateSources=[...serperCandidateSources,...(result?.sources||[])];
    const candidateSources=[...directCandidateSources,...providerCandidateSources];
    if(candidateSources.length){const seenMerged=new Set<string>();const merged=candidateSources.filter(source=>{try{const u=new URL(source.url);u.hash='';const key=u.toString();if(seenMerged.has(key))return false;seenMerged.add(key);return true;}catch{return false;}});result={status:'used',digest:merged.map(source=>String(source.title||'')+' '+String(source.url||'')).join('\n').slice(0,12000),sources:merged,queries:result?.queries||[],model:result?.model||'combined_direct_and_search'};}
    const directCandidateSources=directLeads.map(lead=>({title:lead.title,url:lead.url,snippet:lead.snippet,sourceId:lead.sourceId,discoveryMethod:'direct_source_poll'}));
    const providerCandidateSources=[...serperCandidateSources,...(result?.sources||[])];
    const candidateSources=[...directCandidateSources,...providerCandidateSources];
    const mergedByCanonical=new Map<string,any>();
    for(const source of candidateSources){try{const u=new URL(source.url);u.hash='';const key=u.toString();const previous=mergedByCanonical.get(key);const methods=[...(previous?.discoveryMethods||[]),...(source.discoveryMethods||[]),source.discoveryMethod||(!source.sourceId?'provider_unknown':'direct_source_poll')];if(previous){previous.discoveryMethods=[...new Set(methods)];continue;}mergedByCanonical.set(key,{...source,discoveryMethods:[...new Set(methods)]});}catch{}}
    const merged=[...mergedByCanonical.values()];
    if(merged.length){result={status:'used',digest:merged.map(source=>String(source.title||'')+' '+String(source.url||'')).join('\n').slice(0,12000),sources:merged,queries:result?.queries||[],model:result?.model||'combined_direct_and_search'};}
    const selectedHosts = new Set(searchableSources.map((source) => source.host));
    const resultHosts = [...new Set(candidateSources.map((source) => {
      try { return new URL(source.url).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; }
    }).filter(Boolean))];
    const matchedSelectedHosts = resultHosts.filter((host) => [...selectedHosts].some((selectedHost) => host === selectedHost || host.endsWith('.' + selectedHost))).length;
    const acceptedCandidates: typeof candidateSources = [];
    const seenCandidateUrls = new Set<string>();
    const candidateDecisions = candidateSources.map((source) => {
      let safeUrl = '';
      let canonicalUrl = '';
      let host = '';
      try {
        const parsed = new URL(source.url);
        host = parsed.hostname.toLowerCase().replace(/^www\./, '');
        safeUrl = parsed.origin + parsed.pathname;
        parsed.search = '';
        parsed.hash = '';
        parsed.pathname = parsed.pathname.replace(/\/+$/, '') || '/';
        canonicalUrl = parsed.toString();
      } catch { /* rejected below */ }
      const inSelectedScope = isDiscoveryUrlInScope(source.url, searchableSources);
      const duplicate = Boolean(canonicalUrl && seenCandidateUrls.has(canonicalUrl));
      if (canonicalUrl && !duplicate) seenCandidateUrls.add(canonicalUrl);
      const localityRelevant=pageMentionsSelectedLocality(String(source.title||'')+' '+String(source.snippet||'')+' '+String(source.url||''),localityNames);
      const facebookProfile=isFacebookPersonalProfileUrl(String(source.url||''));
      const accepted = inSelectedScope && !duplicate && !facebookProfile;
      if (accepted) acceptedCandidates.push(source);
      return { title: String(source.title || '').slice(0, 180), url: safeUrl, host, inSelectedScope, duplicate, localityRelevant, facebookProfile, decision: accepted ? 'accepted' : 'rejected', reason: !inSelectedScope ? 'outside_selected_source_domains' : facebookProfile ? 'facebook_personal_profile' : duplicate ? 'duplicate_url' : null };
    });
    const diagnosticDetails = {
      category, query: userQuery, localityCount: selectedLocalities.length, localityIds, localities: localityNames, freshLinksFound: acceptedCandidates.length, historicalRowsLoaded,
      sourceCount: sourceScope.sources.length, sourceIds: sourceScope.sources.map((source) => source.id),
      searchableSourceIds: searchableSources.map((source) => source.id),
      selectedHosts: [...selectedHosts],
      provider, attemptedModels, successfulModel: result?.model || null,
      providerStatus: result?.status || 'failed', directPollStatus: directLeads.length ? 'used' : directPollOutcomes.some((item)=>item.status.startsWith('retrieved')) ? 'no_matching_links' : 'failed',
      directPollSourceCount: directPollSources.length, directPollResultCount: directLeads.length, directPollPageLimitPerSource: 5000, directPollDepthLimit: 10, directPollStartedAt: new Date(directPollStartedAt).toISOString(), directPollDurationMs, directPollFirstStageDurationMs, directPollRetryStageDurationMs, directPollOutcomes, directPollRetryOutcomes, buildCommit: process.env.RENDER_GIT_COMMIT || process.env.COMMIT_SHA || null, directPollBudgetMs:IMMOGR_SEARCH_TOTAL_BUDGET_MS, directPollFirstStageBudgetMs:IMMOGR_FIRST_STAGE_BUDGET_MS, directPollRetryBudgetMs:0, directPollRetryPolicy:'provider_free_background_continuation',directSeedOrder:'locality_exact_then_regional_then_homepage_then_sitemap', directPollPerSourceTimeoutMs:IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS,directPollLocalitySeedTimeoutMs:30_000,directPollConcurrencyLimit:32,
      geminiStatus: geminiStatus === 'not_attempted' && searchDeadlineAt-Date.now() < 1000 ? 'skipped_search_deadline' : geminiStatus, geminiReason: geminiReason || (Date.now() >= searchDeadlineAt ? 'The five-minute search deadline was reached.' : null), serperPrimaryAttempted, serperFallbackAttempted, serperStatus: serperStatus === 'not_attempted' && searchDeadlineAt-Date.now() < 8000 ? 'skipped_search_deadline' : serperStatus, serperReason: serperReason || (Date.now() >= searchDeadlineAt ? 'The five-minute search deadline was reached.' : null),
      reason: String(result?.reason || '').slice(0, 240), queryCount: result?.queries.length || 0,
      groundedSourceCount: candidateSources.length, acceptedCandidateCount: acceptedCandidates.length, providerRelevanceRejectedCount:providerRelevanceRejections.length, providerRelevanceRejections:providerRelevanceRejections.slice(0,100),
      rejectedOutsideSelectedHostCount: candidateDecisions.filter((item) => item.reason === 'outside_selected_source_domains').length,
      duplicateCandidateCount: candidateDecisions.filter((item) => item.duplicate).length,
      resultHostCount: resultHosts.length,
      matchedSelectedHostCount: matchedSelectedHosts, outsideSelectedHostCount: Math.max(0, resultHosts.length - matchedSelectedHosts),
      durationMs, totalElapsedMs:Date.now()-directPollStartedAt, resultLimit: 500,
    };
    try {
      const statePool=await getPool();
      const pending=await statePool.query("SELECT count(*)::int AS n FROM immogr_source_crawl_state WHERE session_id=$1 AND status='active'",[requestId]);
      await statePool.query("UPDATE immogr_discovery_sessions SET active=$2,last_polled_at=now(),diagnostics=CASE WHEN $4 THEN diagnostics ELSE $3::jsonb END WHERE id=$1",[requestId,Number(pending.rows[0]?.n||0)>0,JSON.stringify(diagnosticDetails),Boolean(req.body?.__backgroundResume)]);
      for(const lead of acceptedCandidates){
        let u:URL;try{u=new URL(lead.url);}catch{continue;}
        const host=u.hostname.toLowerCase().replace(/^www\\./,'');
        const source=sourceRegistry.sources.find(item=>{try{const h=new URL(item.homepageUrl||'').hostname.toLowerCase().replace(/^www\\./,'');return host===h||host.endsWith('.'+h);}catch{return false;}});
        const snippet=String((lead as any).snippet||'').replace(/\\s+/g,' ').trim().slice(0,900);
        const localityId=localityIds.find(id=>{const name=IMMOGR_LOCALITIES.find(item=>item.id===id)?.name||'';return name.length>2&&snippet.toLowerCase().includes(name.toLowerCase());})||null;
        const savedLead=await statePool.query("INSERT INTO immogr_discovery_leads(discovery_request_id,source_id,canonical_url,page_title,snippet,snippet_quote,locality_id,discovery_stage,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,'unverified') ON CONFLICT(discovery_request_id,canonical_url) DO UPDATE SET snippet=EXCLUDED.snippet,snippet_quote=EXCLUDED.snippet_quote,locality_id=COALESCE(EXCLUDED.locality_id,immogr_discovery_leads.locality_id),updated_at=now() RETURNING id",
          [requestId,source?.id||null,u.origin+u.pathname,String((lead as any).title||'').slice(0,180),snippet,snippet||null,localityId,String(provider)]);
        if(snippet&&savedLead.rows[0]?.id)await statePool.query("INSERT INTO immogr_discovery_evidence(discovery_lead_id,field_name,quote,source_url,evidence_kind,verification_state) VALUES($1,'snippet',$2,$3,'search_snippet','unverified') ON CONFLICT(discovery_lead_id,field_name) DO UPDATE SET quote=EXCLUDED.quote,source_url=EXCLUDED.source_url,observed_at=now(),verification_state='unverified'",
          [savedLead.rows[0].id,snippet,u.origin+u.pathname]);
      }
    } catch(error) { console.warn('[ImmoGR] discovery persistence failed',String((error as Error)?.message||error).slice(0,140)); }
    res.setHeader('X-Request-Id', requestId);
    void recordApplicationLog({
      level: result?.status === 'used' ? 'info' : 'error', component: 'immogr',
      event: result?.status === 'used' ? 'discovery_succeeded' : 'discovery_failed',
      requestId, message: result?.status === 'used' ? 'ImmoGR broad discovery completed' : 'ImmoGR search providers failed',
      details: diagnosticDetails,
    }).catch(() => {});
    void recordApplicationLog({
      level: 'info', component: 'immogr', event: 'discovery_candidate_journal',
      requestId, message: 'Per-candidate ImmoGR source-scope and deduplication decisions',
      details: { selectedSourceIds: sourceScope.sources.map((source) => source.id), candidates: candidateDecisions },
    }).catch(() => {});
    if (!result || result.status !== 'used') {
      try {
        const statePool=await getPool();
        const pending=await statePool.query("SELECT count(*)::int AS n FROM immogr_source_crawl_state WHERE session_id=$1 AND status='active'",[requestId]);
        await statePool.query("UPDATE immogr_discovery_sessions SET active=$2,last_polled_at=now(),diagnostics=CASE WHEN $4 THEN diagnostics ELSE $3::jsonb END WHERE id=$1",[requestId,Number(pending.rows[0]?.n||0)>0,JSON.stringify(diagnosticDetails),Boolean(req.body?.__backgroundResume)]);
      } catch(error) { console.warn('[ImmoGR] empty discovery diagnostics persistence failed',String((error as Error)?.message||error).slice(0,120)); }
      const reason = result?.reason || geminiReason || serperReason || 'Direct source polling, Serper and Gemini returned no usable URLs.';
      void recordApplicationLog({level:'warn',component:'immogr',event:'discovery_empty',requestId,message:'All ImmoGR discovery stages completed without candidate URLs',details:{...diagnosticDetails,reason:String(reason).slice(0,240)}}).catch(()=>{});
      return res.json({success:true,status:'discovery_empty',category,localities:localityNames,localityIds,generatedAt:new Date().toISOString(),requestId,searchRunId,diagnostics:diagnosticDetails,leads:[],queries:[],listingAdmissionEnabled:false,pageAcquisitionPerformed:false,disclaimer:'No candidate URLs were found. Source and provider outcomes are shown for diagnosis; no listing was verified.'});
    }
    console.info('[ImmoGR] discovery completed', { requestId, ...diagnosticDetails });
    const leads = acceptedCandidates.slice(0, 500).map((source) => {
      let host = '';
      try { host = new URL(source.url).hostname; } catch { /* grounding parser already validates URLs */ }
      return { title: source.title, url: source.url, host, snippet: String((source as any).snippet || '').slice(0, 900), sourceId: String((source as any).sourceId || searchableSources.find((item) => host.toLowerCase().replace(/^www\./, '') === item.host || host.toLowerCase().replace(/^www\./, '').endsWith('.' + item.host))?.id || ''), verification: 'unverified' };
    });
    return res.json({
      success: true, status: 'discovery_only', category, localities: localityNames, localityIds,
      generatedAt: new Date().toISOString(), requestId, searchRunId, diagnostics: { ...diagnosticDetails, returnedLeadCount: leads.length, freshLinksReturned: leads.length, historicalRowsLoaded }, leads, queries: result.queries,
      listingAdmissionEnabled: false, pageAcquisitionPerformed: false,
      disclaimer: 'Broad search-engine candidate URLs only, capped at 100. Results are unverified and are restricted to the selected source domains. No source listing pages were fetched or parsed; review candidate relevance and evidence before treating it as a listing.',
    });
  };
  app.post('/api/immogr/discovery', (req, res) => { if (!requireOwner(req, res)) return; return discoveryHandler(req, res); });

  // Owner-authorized provider-free daily coverage sweep: one source at a time,
  // both pilot localities, round-robin across the complete configured registry.
  const monitorId = 'chur-tschiertschen-v1';
  const monitorLocalityIds = ['chur', 'tschiertschen'];
  let scheduledMonitorBusy = false;
  const runScheduledSourceMonitorTick = async (): Promise<void> => {
    if (scheduledMonitorBusy || !sourceRegistry.sources.length) return;
    scheduledMonitorBusy = true;
    const backgroundWaitDeadline = Date.now() + 65_000;
    while (backgroundCrawlBusy && Date.now() < backgroundWaitDeadline) await new Promise((resolve) => setTimeout(resolve, 250));
    if (backgroundCrawlBusy) { scheduledMonitorBusy = false; console.warn('[ImmoGR] scheduled source monitor deferred: crawl worker still busy'); return; }
    let requestId: string | null = null;
    let sourceId: string | null = null;
    try {
      const pool = await getPool();
      await pool.query(`INSERT INTO immogr_scheduled_source_monitor_state(monitor_id,next_source_index)
        VALUES($1,0) ON CONFLICT(monitor_id) DO NOTHING`, [monitorId]);
      const picked = await pool.query(`UPDATE immogr_scheduled_source_monitor_state
        SET next_source_index=(next_source_index+1) % $2,tick_count=tick_count+1,updated_at=now()
        WHERE monitor_id=$1 RETURNING next_source_index,tick_count`, [monitorId, sourceRegistry.sources.length]);
      if (!picked.rows.length) return;
      const nextIndex = (Number(picked.rows[0].next_source_index) + sourceRegistry.sources.length - 1) % sourceRegistry.sources.length;
      sourceId = sourceRegistry.sources[nextIndex].id;
      requestId = randomUUID();
      await pool.query(`INSERT INTO immogr_discovery_sessions(id,locality_ids,source_ids,category,active,last_polled_at)
        VALUES($1,$2::text[],$3::text[],'both',true,now())`, [requestId, monitorLocalityIds, [sourceId]]);
      await pool.query(`INSERT INTO immogr_scheduled_source_monitor_runs(request_id,source_id,locality_ids,status)
        VALUES($1,$2,$3::text[],'running')`, [requestId, sourceId, monitorLocalityIds]);
      await pool.query("UPDATE immogr_scheduled_source_monitor_state SET last_started_at=now() WHERE monitor_id=$1", [monitorId]);
      const mock: any = { statusCode: 200, payload: null, status(code: number) { this.statusCode = code; return this; }, setHeader(_name: string, _value: string) { return this; }, json(payload: unknown) { this.payload = payload; return this; } };
      await discoveryHandler({ body: { localityIds: monitorLocalityIds, sourceIds: [sourceId], category: 'both', __resumeSessionId: requestId, __backgroundResume: true } }, mock);
      const session = await pool.query("SELECT active FROM immogr_discovery_sessions WHERE id=$1", [requestId]);
      const status = Boolean(session.rows[0]?.active) ? 'active' : 'completed';
      const diagnostics = mock.payload?.diagnostics || {};
      await pool.query(`UPDATE immogr_scheduled_source_monitor_runs
        SET status=$2,last_polled_at=now(),finished_at=CASE WHEN $2='active' THEN NULL ELSE now() END,diagnostics=$3::jsonb
        WHERE request_id=$1`, [requestId, status, JSON.stringify(diagnostics)]);
      await pool.query(`UPDATE immogr_scheduled_source_monitor_state
        SET last_source_id=$2,last_request_id=$3,last_status=$4,last_finished_at=now(),updated_at=now()
        WHERE monitor_id=$1`, [monitorId, sourceId, requestId, status]);
      console.info('[ImmoGR] scheduled source monitor tick', { sourceId, requestId, status, localityIds: monitorLocalityIds, provider: 'direct_public_source_only', directPollStatus: diagnostics.directPollStatus || 'unknown' });
    } catch (error) {
      if (requestId) {
        const pool = await getPool().catch(() => null);
        if (pool) {
          const session = await pool.query("SELECT active FROM immogr_discovery_sessions WHERE id=$1", [requestId]).catch(() => ({ rows: [] as any[] }));
          const resumable = Boolean(session.rows[0]?.active);
          const status = resumable ? 'active' : 'failed';
          const diagnostics = { error: String((error as Error)?.message || error).slice(0, 180), resumable };
          await pool.query("UPDATE immogr_scheduled_source_monitor_runs SET status=$2,last_polled_at=now(),finished_at=CASE WHEN $2='active' THEN NULL ELSE now() END,diagnostics=$3::jsonb WHERE request_id=$1", [requestId, status, JSON.stringify(diagnostics)]).catch(() => undefined);
          await pool.query("UPDATE immogr_scheduled_source_monitor_state SET last_source_id=$2,last_request_id=$3,last_status=$4,last_finished_at=now(),updated_at=now() WHERE monitor_id=$1", [monitorId, sourceId, status]).catch(() => undefined);
        }
      }
      console.warn('[ImmoGR] scheduled source monitor tick failed', { sourceId, error: String((error as Error)?.message || error).slice(0, 140) });
    } finally { scheduledMonitorBusy = false; }
  };
  // Provider-free background continuation of unfinished public crawl queues from Owner searches.
  let backgroundCrawlBusy=false;
  const backgroundCrawlTimer=setInterval(async()=>{
    if(backgroundCrawlBusy||scheduledMonitorBusy)return;
    backgroundCrawlBusy=true;
    try{
      const pool=await getPool();
      const result=await pool.query("SELECT s.id,s.locality_ids,s.source_ids,s.category,c.source_id FROM immogr_discovery_sessions s JOIN immogr_source_crawl_state c ON c.session_id=s.id WHERE s.active=true AND c.status='active' ORDER BY c.last_polled_at ASC NULLS FIRST LIMIT 1");
      const session=result.rows[0];
      if(session){
        const mock:any={statusCode:200,payload:null,status(code:number){this.statusCode=code;return this;},setHeader(_name:string,_value:string){return this;},json(payload:unknown){this.payload=payload;return this;}};
        await discoveryHandler({body:{localityIds:session.locality_ids,sourceIds:[session.source_id],category:session.category,__resumeSessionId:session.id,__backgroundResume:true}},mock);
        const monitorSession=await pool.query("SELECT active FROM immogr_discovery_sessions WHERE id=$1",[session.id]);
        const monitorStatus=Boolean(monitorSession.rows[0]?.active)?'active':'completed';
        await pool.query("UPDATE immogr_scheduled_source_monitor_runs SET status=$2,last_polled_at=now(),finished_at=CASE WHEN $2='active' THEN NULL ELSE now() END,diagnostics=CASE WHEN $3::jsonb='{}'::jsonb THEN diagnostics ELSE $3::jsonb END WHERE request_id=$1",[session.id,monitorStatus,JSON.stringify(mock.payload?.diagnostics||{})]);
      }
    }catch(error){console.warn('[ImmoGR] background crawl tick failed',String((error as Error)?.message||error).slice(0,140));}
    finally{backgroundCrawlBusy=false;}
  },60_000);
  backgroundCrawlTimer.unref?.();

  app.post('/api/immogr/runs/:runId/ui-snapshot', async (req, res) => {
    if (!requireOwner(req, res)) return;
    const runId = String(req.params.runId || '');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(runId)) return res.status(400).json({ error: 'Invalid run ID.' });
    const snapshot = req.body?.snapshot;
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot) || snapshot.schemaVersion !== 1 || snapshot.runId !== runId || !snapshot.viewport || typeof snapshot.viewport !== 'object' || !snapshot.results || typeof snapshot.results !== 'object' || !Array.isArray(snapshot.results.visibleCards) || snapshot.results.visibleCards.length > 30) return res.status(400).json({ error: 'Invalid ImmoGR UI snapshot.' });
    const serialized = JSON.stringify(snapshot);
    if (serialized.length > 48 * 1024) return res.status(413).json({ error: 'UI snapshot exceeds the 48 KB limit.' });
    try {
      const pool = await getPool();
      const run = await pool.query('SELECT id FROM immogr_runs WHERE id=$1', [runId]);
      if (!run.rows.length) return res.status(404).json({ error: 'Search run not found.' });
      await pool.query(`INSERT INTO immogr_ui_snapshots (run_id, snapshot) VALUES ($1, $2::jsonb)
        ON CONFLICT (run_id) DO UPDATE SET snapshot=EXCLUDED.snapshot, captured_at=now()`, [runId, serialized]);
      return res.status(201).json({ success: true, runId, captured: true, bytes: serialized.length });
    } catch (error) {
      console.error('[ImmoGR] UI snapshot save failed', String((error as Error)?.message || error).slice(0,160));
      return res.status(503).json({ error: 'Could not save the UI snapshot. Check database connectivity and migration 041.' });
    }
  });

  app.get('/api/immogr/runs/:runId/ui-snapshot', async (req, res) => {
    if (!requireOwner(req, res)) return;
    const runId = String(req.params.runId || '');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(runId)) return res.status(400).json({ error: 'Invalid run ID.' });
    try {
      const pool = await getPool();
      const result = await pool.query('SELECT snapshot, captured_at FROM immogr_ui_snapshots WHERE run_id=$1', [runId]);
      if (!result.rows.length) return res.status(404).json({ success: false, code: 'UI_SNAPSHOT_NOT_FOUND' });
      return res.json({ success: true, runId, snapshot: result.rows[0].snapshot, capturedAt: result.rows[0].captured_at });
    } catch (error) {
      console.error('[ImmoGR] UI snapshot read failed', String((error as Error)?.message || error).slice(0,160));
      return res.status(503).json({ error: 'Could not read the UI snapshot. Check database connectivity and migration 041.' });
    }
  });

  app.get('/api/immogr/runs/:runId/events/stream', async (req, res) => {
    if (!requireOwner(req, res)) return;
    const requestedRunId = String(req.params.runId || '');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestedRunId)) return res.status(400).json({ error: 'Invalid run ID.' });
    let pool: any;
    try { pool = await getPool(); } catch { return res.status(503).json({ error: 'ImmoGR event journal database unavailable.' }); }
    res.status(200);
    res.setHeader('Content-Type','text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control','no-cache, no-transform');
    res.setHeader('Connection','keep-alive');
    res.setHeader('X-Accel-Buffering','no');
    res.flushHeaders?.();
    res.write('data: ' + JSON.stringify({ eventType:'connected', runId:requestedRunId }) + '\n\n');
    let lastId = Math.max(0, Number(req.query.afterId) || 0);
    let closed = false, busy = false;
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout> | null = null;
    const finish = () => { if (closed) return; closed = true; if (timer) clearTimeout(timer); res.end(); };
    const poll = async () => {
      if (closed || busy) return;
      if (Date.now() - started > 15 * 60_000) return finish();
      busy = true;
      try {
        const result = await pool.query('SELECT id,event_type,payload,created_at FROM immogr_events WHERE run_id=$1 AND id>$2 ORDER BY id ASC LIMIT 100',[requestedRunId,lastId]);
        for (const row of result.rows) {
          lastId = Number(row.id);
          res.write('data: ' + JSON.stringify({ id:lastId,eventType:row.event_type,payload:row.payload,createdAt:row.created_at }) + '\n\n');
          if (row.event_type === 'run_completed' || row.event_type === 'run_failed') { busy = false; return finish(); }
        }
      } catch {
        res.write('data: ' + JSON.stringify({ eventType:'journal_error',message:'Could not read the event journal.' }) + '\n\n');
      } finally { busy = false; }
      if (!closed) timer = setTimeout(poll,1000);
    };
    res.on('close',finish);
    void poll();
  });

  app.post('/api/immogr/search', async (req, res) => {
    if (!requireOwner(req, res)) return;
    const requestedRunId = typeof req.body?.runId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(req.body.runId) ? req.body.runId : randomUUID();
    const discoveryRequestId=typeof req.body?.discoveryRequestId==='string'?req.body.discoveryRequestId:'';
    if(!discoveryRequestId)return res.status(400).json({success:false,code:'DISCOVERY_SESSION_REQUIRED',error:'A fresh discovery session is required for each user search.'});
    let requestStartedAt=Date.now();
    try{
      const sessionPool=await getPool();
      const session=await sessionPool.query('SELECT created_at,search_run_id FROM immogr_discovery_sessions WHERE id=$1',[discoveryRequestId]);
      if(!session.rows.length||String(session.rows[0].search_run_id||'')!==requestedRunId)return res.status(409).json({success:false,code:'DISCOVERY_RUN_MISMATCH',error:'Discovery links do not belong to this foreground search run. Start a new search.'});
      requestStartedAt=new Date(session.rows[0].created_at).getTime();
    }catch(error){console.warn('[ImmoGR] isolated search session lookup failed',String((error as Error)?.message||error).slice(0,120));return res.status(503).json({success:false,code:'DISCOVERY_SESSION_UNAVAILABLE',error:'Could not verify the current discovery session.'});}
    const requestDeadlineAt=requestStartedAt+IMMOGR_SEARCH_TOTAL_BUDGET_MS;
    const acquisitionAbortController=new AbortController();
    let deadlinePartialPayload:any=null;
    const hardDeadlineTimer=setTimeout(()=>{
      acquisitionAbortController.abort();
      if(!res.headersSent)res.status(200).json(deadlinePartialPayload||{success:true,status:'partial',code:'SEARCH_DEADLINE_REACHED',runId:null,discovered:0,fetched:0,failed:0,candidateCount:0,candidates:[],pages:[],generatedAt:new Date().toISOString()});
    },Math.max(0,requestDeadlineAt-Date.now()));
    let runId: string | null = requestedRunId;
    let pool: any = null;
    let emitRunEvent: (eventType: string, payload?: Record<string, unknown>, listingId?: string | null) => Promise<void> = async () => {};
    try {
    if (!Array.isArray(req.body?.discoveryLeads) && (!searchClient || !searchModels.length) && !serperEnabled) {
      return res.status(503).json({ success: false, code: 'SEARCH_PROVIDER_UNAVAILABLE', error: 'Configure Gemini Google Search or Serper to start ImmoGR search.' });
    }
    const maxPages = Math.max(1, Math.min(5000, Number.isFinite(Number(req.body?.maxPages)) ? Math.floor(Number(req.body.maxPages)) : 5000));
    const mockResponse: any = {
      statusCode: 200, payload: null, headers: {},
      setHeader(name: string, value: string) { this.headers[name] = value; return this; },
      status(code: number) { this.statusCode = code; return this; },
      json(payload: unknown) { this.payload = payload; return this; },
    };
    if (Array.isArray(req.body?.discoveryLeads)) {
      const scope = resolveDiscoverySourceScope(req.body?.sourceIds, sourceRegistry.sources);
      const localityIds = Array.isArray(req.body?.localityIds) ? req.body.localityIds : [];
      const selectedLocalities = localityIds.map((id: unknown) => IMMOGR_LOCALITIES.find((item) => item.id === String(id)));
      if ('error' in scope || !localityIds.length || selectedLocalities.some((item: any) => !item)) {
        return res.status(400).json({ success: false, code: 'INVALID_DISCOVERY_INPUT', error: 'Invalid source or locality scope for discovered leads.' });
      }
      const safeLeads = req.body.discoveryLeads.slice(0, 10000).flatMap((item: any) => {
        const url = typeof item?.url === 'string' ? item.url : '';
        if (!isDiscoveryUrlInScope(url, scope.sources)) return [];
        try {
          const parsed = new URL(url);
          parsed.hash = '';
          return [{ title: String(item.title || '').slice(0, 180), url: parsed.toString(), snippet: String(item.snippet || '').slice(0, 900), sourceId: String(item.sourceId || scope.sources.find((source) => { const host = parsed.hostname.toLowerCase().replace(/^www\./, ''); return host === source.host || host.endsWith('.' + source.host); })?.id || '') }];
        } catch { return []; }
      });
      mockResponse.payload = { success: true, status: 'discovery_only', leads: safeLeads, requestId: req.body?.discoveryRequestId || null, diagnostics: req.body?.discoveryDiagnostics || null };
    } else {
      await discoveryHandler({ body: { ...(req.body || {}), __searchStartedAt: requestStartedAt } }, mockResponse);
    }
    if (mockResponse.statusCode >= 400 || !mockResponse.payload?.success) {
      return res.status(mockResponse.statusCode || 502).json(mockResponse.payload || { success: false, code: 'DISCOVERY_FAILED' });
    }
    const allDiscoveryLeads = (mockResponse.payload.leads || []).slice(0, 10000);
    deadlinePartialPayload={success:true,status:'partial',code:'SEARCH_DEADLINE_REACHED',runId:requestedRunId,discovered:allDiscoveryLeads.length,freshLinks:allDiscoveryLeads.length,historicalDiscoveryRowsLoaded:0,discoveryDiagnostics:mockResponse.payload.diagnostics||null,fetched:0,fetchedPages:0,verifiedDetailPages:0,qualifiedListings:0,failed:0,candidateCount:0,candidates:[],pages:[],generatedAt:new Date().toISOString()};
    if(res.headersSent)return;
    const discoveryLeadCount = allDiscoveryLeads.length;
    let leads = allDiscoveryLeads.slice(0, maxPages);
    const startedAt = new Date();
    if(Date.now()>=requestDeadlineAt)return res.status(200).json(deadlinePartialPayload);
    pool = await getPool();
    if(res.headersSent)return;
    emitRunEvent = async (eventType, payload = {}, listingId = null) => {
      try { await pool.query('INSERT INTO immogr_events (run_id,listing_id,event_type,payload) VALUES ($1,$2,$3,$4::jsonb)',[runId,listingId,eventType,JSON.stringify(payload)]); }
      catch (error) { console.warn('[ImmoGR] event journal write failed',eventType,String((error as Error)?.message || error).slice(0,100)); }
    };
    const category = 'direct_rental' as const;
    const extractionCategory = 'direct_rental' as const;
    const localityIds = Array.isArray(req.body?.localityIds) ? req.body.localityIds.map(String) : [];
    const selectedSources = sourceRegistry.sources.filter((source) => (req.body?.sourceIds || []).includes(source.id));
    const recheckSources = selectedSources;
    const recheckLimit = Math.min(5, Math.max(0, maxPages - leads.length));
    let staleRecheckCount = 0;
    if (recheckLimit > 0 && localityIds.length && recheckSources.length) {
      const stale = await pool.query(
        "SELECT listing_id,source_id,url FROM (SELECT DISTINCT ON (l.id,sp.source_id) l.id AS listing_id,sp.source_id,COALESCE(sp.final_url,sp.requested_url) AS url,l.last_checked_at FROM immogr_listings l JOIN immogr_evidence e ON e.listing_id=l.id JOIN immogr_source_pages sp ON sp.id=e.source_page_id WHERE l.locality_id=ANY($1::text[]) AND sp.source_id=ANY($2::text[]) AND (l.last_checked_at IS NULL OR l.last_checked_at < now()-interval '7 days') AND l.availability_state <> 'unavailable' AND sp.retrieval_status='retrieved' AND COALESCE(sp.final_url,sp.requested_url) IS NOT NULL ORDER BY l.id,sp.source_id,sp.observed_at DESC) stale ORDER BY last_checked_at NULLS FIRST LIMIT $3",
        [localityIds,recheckSources.map((source)=>source.id),recheckLimit],
      );
      const knownUrls=new Set(leads.map((lead:any)=>lead.url));
      for(const row of stale.rows){
        if(knownUrls.has(row.url))continue;
        let host='';try{host=new URL(row.url).hostname;}catch{continue;}
        leads.push({title:'Saved listing — freshness recheck',url:row.url,host,sourceId:row.source_id,listingId:row.listing_id,recheck:true,verification:'previously observed'});
        knownUrls.add(row.url);staleRecheckCount++;
      }
    }
    await pool.query(
      "INSERT INTO immogr_runs (id,mode,category,status,config_snapshot,counters) VALUES ($1,'source_acquisition',$2,'running',$3::jsonb,$4::jsonb)",
      [runId, category, JSON.stringify({ localityIds, sourceIds: selectedSources.map((source) => source.id), category, maxPages, staleRecheckCount, discoveryRequestId: mockResponse.payload.requestId || req.body?.discoveryRequestId || null, discoveryDiagnostics: mockResponse.payload.diagnostics || null, discoveryStartedAt: requestStartedAt, deadlineAt: requestDeadlineAt }), JSON.stringify({ discovered: discoveryLeadCount, staleRechecks: staleRecheckCount, queued: leads.length, discoverySourceOutcomes: mockResponse.payload.diagnostics?.directPollOutcomes || [], discoveryRetryOutcomes: mockResponse.payload.diagnostics?.directPollRetryOutcomes || [] })],
    );
    // Discovery snippets are unverified leads; never create a listing row from a URL/snippet alone.
    let discoverySavedCount=0;
    const discoveryRequestId=String(mockResponse.payload.requestId||req.body?.discoveryRequestId||runId);
    for(const lead of allDiscoveryLeads){
      if(Date.now()>=requestDeadlineAt||acquisitionAbortController.signal.aborted)break;
      let u:URL;try{u=new URL(lead.url);}catch{continue;}
      const host=u.hostname.toLowerCase().replace(/^www\\./,'');
      const source=selectedSources.find(item=>{try{const h=new URL(item.homepageUrl||'').hostname.toLowerCase().replace(/^www\\./,'');return host===h||host.endsWith('.'+h);}catch{return false;}});
      const snippet=String(lead.snippet||'').replace(/\\s+/g,' ').trim().slice(0,900);
      const locality=IMMOGR_LOCALITIES.filter(item=>localityIds.includes(item.id)).find(item=>{const token=item.name.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();return token.length>2&&(String(lead.title||'')+' '+snippet).normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().includes(token);});
      const savedLead=await pool.query("INSERT INTO immogr_discovery_leads(run_id,discovery_request_id,source_id,canonical_url,page_title,snippet,snippet_quote,locality_id,discovery_stage,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,'unverified') ON CONFLICT(discovery_request_id,canonical_url) DO NOTHING RETURNING id",
        [runId,discoveryRequestId,source?.id||null,u.origin+u.pathname,String(lead.title||'').slice(0,180),snippet,snippet||null,locality?.id||null,String(mockResponse.payload.diagnostics?.provider||'direct_source_poll')]);
      if(snippet&&savedLead.rows[0]?.id)await pool.query("INSERT INTO immogr_discovery_evidence(discovery_lead_id,field_name,quote,source_url,evidence_kind,verification_state) VALUES($1,'snippet',$2,$3,'search_snippet','unverified') ON CONFLICT(discovery_lead_id,field_name) DO UPDATE SET quote=EXCLUDED.quote,source_url=EXCLUDED.source_url,observed_at=now(),verification_state='unverified'",
        [savedLead.rows[0].id,snippet,u.origin+u.pathname]);
      discoverySavedCount++;
      await emitRunEvent('discovery_lead_saved',{url:u.origin+u.pathname,sourceId:source?.id||null,localityId:locality?.id||null,snippetEvidence:Boolean(snippet)});
    }
    await pool.query("UPDATE immogr_runs SET counters=counters || $2::jsonb WHERE id=$1",[runId,JSON.stringify({discoverySaved:discoverySavedCount})]);
    await emitRunEvent('run_started',{ category, localityCount:localityIds.length, sourceCount:selectedSources.length, discovered:discoveryLeadCount, staleRechecks:staleRecheckCount, queued:leads.length });
    if(staleRecheckCount)await emitRunEvent('stale_recheck_queued',{count:staleRecheckCount});
    for (const source of selectedSources) {
      let domain = '';
      try { domain = new URL(source.homepageUrl || '').hostname.toLowerCase().replace(/^www\./, ''); } catch {}
      if (domain) await pool.query(
        'INSERT INTO immogr_sources (id,canonical_domain,operator_name,metadata) VALUES ($1,$2,$3,$4::jsonb) ON CONFLICT (id) DO UPDATE SET canonical_domain=EXCLUDED.canonical_domain,operator_name=EXCLUDED.operator_name,metadata=immogr_sources.metadata || EXCLUDED.metadata',
        [source.id, domain, source.name, JSON.stringify({ category: source.category, inventoryVersion: 1 })],
      );
    }
    const candidates: any[] = [];
    const pageResults: any[] = [];
    deadlinePartialPayload={...deadlinePartialPayload,runId,discoverySaved:discoverySavedCount,candidates,pages:pageResults};
    let detailLinksDiscovered = 0;
    const queuedLeadUrls = new Set(leads.map((lead: any) => { try { const url = new URL(lead.url); url.hash = ''; return url.toString(); } catch { return lead.url; } }));
    let publicIndexOnlyCount = 0;
    const hostQueues = new Map<string, Promise<void>>();
    const hostLastStarted = new Map<string, number>();
    const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    let cursor = 0;
    const worker = async () => {
      while (cursor < leads.length && Date.now()<requestDeadlineAt && !acquisitionAbortController.signal.aborted) {
        const lead = leads[cursor++];
        const source = selectedSources.find((item) => { try { const host = new URL(lead.url).hostname.toLowerCase().replace(/^www\./,''); const base = new URL(item.homepageUrl || '').hostname.toLowerCase().replace(/^www\./,''); return host === base || host.endsWith('.' + base); } catch { return false; } });
        if (!source) { pageResults.push({ url: lead.url, status: 'skipped', reason: 'source_not_found' }); await emitRunEvent('page_skipped',{reason:'source_not_found'}); continue; }

        await emitRunEvent('page_fetch_started',{sourceId:source.id,sourceName:source.name});
        const requestedHost = new URL(lead.url).hostname.toLowerCase().replace(/^www\./,'');
        const previous = hostQueues.get(requestedHost) || Promise.resolve();
        let releaseHost!: () => void;
        const currentSlot = new Promise<void>((resolve) => { releaseHost = resolve; });
        hostQueues.set(requestedHost, currentSlot);
        await previous;
        const sinceLast = Date.now() - (hostLastStarted.get(requestedHost) || 0);
        if (sinceLast < 500) await pause(500 - sinceLast);
        hostLastStarted.set(requestedHost, Date.now());
        if(Date.now()>=requestDeadlineAt||acquisitionAbortController.signal.aborted){releaseHost();pageResults.push({url:lead.url,status:'timeout',reason:'search_deadline'});continue;}
        let abortFetchListener:(()=>void)|null=null;
        const abortFetchPromise=new Promise<any>((resolve)=>{
          abortFetchListener=()=>resolve({ok:false,requestedUrl:lead.url,code:'timeout'});
          acquisitionAbortController.signal.addEventListener('abort',abortFetchListener,{once:true});
        });
        const fetched = await Promise.race([
          fetchImmoGRPage(lead.url, { allowedHosts: [new URL(source.homepageUrl || '').hostname], signal:acquisitionAbortController.signal, timeoutMs:Math.max(1000,Math.min(12000,requestDeadlineAt-Date.now())) }),
          abortFetchPromise,
        ]);
        if(abortFetchListener)acquisitionAbortController.signal.removeEventListener('abort',abortFetchListener);
        releaseHost();
        if (fetched.ok === false) {
          await pool.query(
            "INSERT INTO immogr_source_pages (source_id,run_id,requested_url,http_status,content_type,retrieval_status,metadata) VALUES ($1,$2,$3,$4,'', 'failed',$5::jsonb)",
            [source.id, runId, lead.url, fetched.statusCode || null, JSON.stringify({ code: fetched.code, detail: fetched.detail || null })],
          );
          if (fetched.statusCode === 404 || fetched.statusCode === 410) {
            await pool.query("UPDATE immogr_listings l SET availability_state='unavailable',last_checked_at=now(),updated_at=now() WHERE (l.canonical_url=$1 OR EXISTS (SELECT 1 FROM immogr_evidence e WHERE e.listing_id=l.id AND e.source_url=$1)) AND NOT EXISTS (SELECT 1 FROM immogr_evidence e2 WHERE e2.listing_id=l.id AND e2.source_url<>$1)",[lead.url]);
          }
          pageResults.push({ url: lead.url, status: fetched.code === 'timeout' ? 'timeout' : 'failed', reason: fetched.code });
          await emitRunEvent(fetched.code === 'timeout' ? 'page_fetch_timeout' : 'page_fetch_failed',{sourceId:source.id,reason:fetched.code,httpStatus:fetched.statusCode||null});
          continue;
        }
        const page = fetched.page;
        await pool.query("UPDATE immogr_listings l SET last_checked_at=now(),updated_at=now() WHERE l.canonical_url IN ($1,$2) OR EXISTS (SELECT 1 FROM immogr_evidence e WHERE e.listing_id=l.id AND e.source_url IN ($1,$2))",[lead.url,page.finalUrl]);
        const finalHost = new URL(page.finalUrl).hostname.toLowerCase().replace(/^www\./,'');
        const sourceHomepageHost = new URL(source.homepageUrl || '').hostname.toLowerCase().replace(/^www\./,'');
        if (!(finalHost === sourceHomepageHost || finalHost.endsWith('.' + sourceHomepageHost))) {
          await pool.query("INSERT INTO immogr_source_pages (source_id,run_id,requested_url,final_url,http_status,content_type,retrieval_status,metadata) VALUES ($1,$2,$3,$4,$5,$6,'failed',$7::jsonb)", [source.id, runId, page.requestedUrl, page.finalUrl, page.statusCode, page.contentType, JSON.stringify({ code: 'redirected_outside_source_domain' })]);
          pageResults.push({ url: lead.url, status: 'failed', reason: 'redirected_outside_source_domain' });
          continue;
        }        await emitRunEvent('page_retrieved',{sourceId:source.id,httpStatus:page.statusCode,bytes:page.bytes,redirectCount:page.redirectCount});
        const parsedPage = parseImmoGRHtml(page.html, page.finalUrl);
        const selectedLocalityNames = localityIds.map((id: string) => IMMOGR_LOCALITIES.find((item) => item.id === id)?.name).filter(Boolean) as string[];
        const pageType = classifyImmoGRPage({page:parsedPage,pageUrl:page.finalUrl,localityNames:selectedLocalityNames});
        const publishedAt = extractImmoGRPublicationDate(parsedPage);
        await emitRunEvent('page_parsed',{sourceId:source.id,pageType,titlePresent:Boolean(parsedPage.title),jsonLdCount:parsedPage.jsonLd.length,linkCount:parsedPage.links.length,textChars:parsedPage.text.length});
        if(['login_gate','profile','homepage','other'].includes(pageType)){pageResults.push({url:lead.url,finalUrl:page.finalUrl,status:'non_listing_page',pageType,sourceId:source.id});await emitRunEvent('page_rejected_non_listing',{sourceId:source.id,pageType});continue;}
        const sourceHost = new URL(page.finalUrl).hostname.toLowerCase().replace(/^www\./,'');
        const detailLinks = extractImmoGRDetailLinks({page:parsedPage,pageUrl:page.finalUrl,sourceHost,localities:localityIds.map((id:string)=>IMMOGR_LOCALITIES.find((item)=>item.id===id)?.name||'').filter(Boolean),maxLinks:Math.max(0,maxPages-leads.length)});
        let queuedFromCatalog=0;
        for(const detail of detailLinks){
          if(leads.length>=maxPages)break;
          if(queuedLeadUrls.has(detail.url))continue;
          queuedLeadUrls.add(detail.url);
          leads.push({title:detail.title||parsedPage.title||source.name,url:detail.url,host:sourceHost,snippet:detail.snippet||'Individual listing discovered from source catalogue.',sourceId:source.id,sourceName:source.name,verification:'unverified',discoveredFrom:page.finalUrl});
          queuedFromCatalog++;detailLinksDiscovered++;
        }
        if(queuedFromCatalog){
          pageResults.push({url:lead.url,finalUrl:page.finalUrl,status:'catalog_expanded',sourceId:source.id,detailLinksDiscovered:queuedFromCatalog});
          await emitRunEvent('detail_links_discovered',{sourceId:source.id,catalogueUrl:page.finalUrl,count:queuedFromCatalog,queuedTotal:leads.length});
          continue;
        }
        const hasStructuredListingData=parsedPage.jsonLd.some((item:any)=>/RealEstateListing|Apartment|House|Accommodation|ItemList/i.test(JSON.stringify(item)))||extractImmoGRStructuredLocalityBlocks(parsedPage.jsonLd||[],selectedLocalityNames,100).length>0;
        if(isImmoGRCatalogPageUrl(page.finalUrl)&&!hasStructuredListingData){
          pageResults.push({url:lead.url,finalUrl:page.finalUrl,status:'catalog_without_detail_links',sourceId:source.id,detailLinksDiscovered:0});
          await emitRunEvent('catalog_skipped',{sourceId:source.id,reason:'no_locality_matched_detail_links',url:page.finalUrl});
          continue;
        }
        const sourcePage = await pool.query(
          "INSERT INTO immogr_source_pages (source_id,run_id,requested_url,final_url,http_status,content_type,content_fingerprint,retrieval_status,parser_version,metadata) VALUES ($1,$2,$3,$4,$5,$6,$7,'retrieved','immogr-html-v1',$8::jsonb) RETURNING id",
          [source.id, runId, page.requestedUrl, page.finalUrl, page.statusCode, page.contentType, page.contentFingerprint, JSON.stringify({ bytes: page.bytes, redirectCount: page.redirectCount, title: parsedPage.title, description: parsedPage.description, pageType, linkCount: parsedPage.links.length, jsonLdCount: parsedPage.jsonLd.length })],
        );
        const pageText = [parsedPage.title, parsedPage.description, parsedPage.text, ...(parsedPage.metadata || []).map((item) => item.quote), ...(parsedPage.microdata || []).map((item) => item.quote), 'STRUCTURED DATA JSON-LD:', JSON.stringify(parsedPage.jsonLd).slice(0,12000)].filter(Boolean).join('\\n').slice(0,30000);
        const deterministicRaw = extractImmoGRDeterministicCandidates({ page: parsedPage, pageUrl: page.finalUrl, localities: selectedLocalityNames, allowedLinks: parsedPage.links.map((item) => item.url), sourceId: source.id, sourceHost });
        let analysis: any = normalizeImmoGRListingAnalysis({...deterministicRaw,pageType}, {
          pageUrl: page.finalUrl, sourceHost, pageText, category: extractionCategory,
          localities: IMMOGR_LOCALITIES.filter((item) => localityIds.includes(item.id)).map((item) => ({ id: item.id, name: item.name })),
          allowedLinks: parsedPage.links.map((item) => item.url),
        });
        let modelUsed = '';
        const methodByUrl = new Map<string, string>((deterministicRaw.candidates as any[] || []).map((item) => [String(item.url || page.finalUrl), String(item.extractionMethod || 'deterministic_parser')]));
        analysis.candidates = analysis.candidates.map((item: any) => ({ ...item, extractionMethod: methodByUrl.get(item.url) || 'deterministic_parser' }));
        const deterministicHasQualified = analysis.candidates.some((item: any) => item.qualification === 'qualified_candidate');
        const deterministicNeedsInterpretation = pageType === 'listing_detail' && (analysis.candidates.length === 0 || analysis.candidates.some((item: any) => item.qualification !== 'qualified_candidate' && (item.propertyType === 'unknown' || item.rooms == null || item.localityId == null || item.priceAmount == null || item.currency == null || item.pricePeriod === 'unknown' || !item.rentalOffer || !item.url || item.reasons?.some((reason: string) => reason.includes('Separate exact page evidence')))));
        if (!deterministicHasQualified && deterministicNeedsInterpretation && searchClient && searchModels.length) {
          const prompt = buildImmoGRListingPrompt({ pageUrl: page.finalUrl, pageTitle: parsedPage.title, category: extractionCategory, localityNames: selectedLocalityNames, pageText, links: parsedPage.links });
          let modelAnalysis: any = null;
          for (const model of searchModels.slice(0, 2)) {
            if(Date.now()>=requestDeadlineAt||acquisitionAbortController.signal.aborted)break;
            const controller = new AbortController();
            const abortModel=()=>controller.abort();
            if(acquisitionAbortController.signal.aborted)controller.abort();else acquisitionAbortController.signal.addEventListener('abort',abortModel,{once:true});
            const modelTimer = setTimeout(() => controller.abort(), Math.max(1,Math.min(30000,requestDeadlineAt-Date.now())));
            try {
              const response = await searchClient.models.generateContent({ model, contents: prompt, config: { responseMimeType: 'application/json', temperature: 0.1, abortSignal: controller.signal } });
              let output = '';
              try { if (typeof response?.text === 'string') output = response.text; } catch {}
              if (!output) output = (response?.candidates?.[0]?.content?.parts || []).map((part: any) => typeof part?.text === 'string' ? part.text : '').join('');
              const raw = parseImmoGRModelJson(output);
              if (!raw) continue;
              modelAnalysis = normalizeImmoGRListingAnalysis({...raw,pageType}, {
                pageUrl: page.finalUrl, sourceHost, pageText, category: extractionCategory,
                localities: IMMOGR_LOCALITIES.filter((item) => localityIds.includes(item.id)).map((item) => ({ id: item.id, name: item.name })),
                allowedLinks: parsedPage.links.map((item) => item.url),
              });
              modelUsed = model;
              break;
            } catch (error) { console.warn('[ImmoGR] optional model interpretation failed', source.id, String((error as Error)?.message || error).slice(0,120)); }
            finally { clearTimeout(modelTimer); acquisitionAbortController.signal.removeEventListener('abort',abortModel); }
          }
          if (modelAnalysis?.candidates?.length) {
            const merged = new Map<string, any>();
            for (const item of [...analysis.candidates, ...modelAnalysis.candidates.map((candidate: any) => ({ ...candidate, extractionMethod: 'llm_interpretation' }))]) {
              const key = item.url || item.title;
              const existing = merged.get(key);
              if (!existing || item.evidence.length > existing.evidence.length) merged.set(key, item);
            }
            analysis = { ...modelAnalysis, candidates: [...merged.values()].slice(0,15) };
          }
        }
        await emitRunEvent('extraction_completed',{sourceId:source.id,methodCounts:{deterministic:analysis.candidates.filter((item:any)=>item.extractionMethod!=='llm_interpretation').length,llm:analysis.candidates.filter((item:any)=>item.extractionMethod==='llm_interpretation').length},candidateCount:analysis.candidates.length});
        for (const candidate of analysis.candidates) {
          if(Date.now()>=requestDeadlineAt||acquisitionAbortController.signal.aborted)break;
          if(!candidate.localityId||!localityIds.includes(candidate.localityId)){pageResults.push({url:lead.url,status:'candidate_rejected',reason:'locality_not_in_selected_scope'});continue;}
          const monthlyRent = candidate.pricePeriod === 'month' && candidate.currency === 'CHF' ? candidate.priceAmount : null;
          const qualification = candidate.qualification === 'qualified_candidate' ? 'qualified' : candidate.qualification === 'rejected' ? 'rejected' : 'needs_review';
          const dedupKey = buildImmoGRDedupKey(candidate);
          const availabilityState = classifyImmoGRAvailability(candidate.availability);
          const existingListing = await pool.query(
            "SELECT id,canonical_url FROM immogr_listings WHERE canonical_url=$1 OR ($2::text IS NOT NULL AND dedup_key=$2) ORDER BY CASE WHEN canonical_url=$1 THEN 0 ELSE 1 END LIMIT 1",
            [candidate.url,dedupKey],
          );
          const saved = existingListing.rows.length
            ? await pool.query(
              "UPDATE immogr_listings SET dedup_key=COALESCE($2,dedup_key),last_seen_at=now(),last_checked_at=now(),category=$3,locality_id=COALESCE($4,locality_id),property_type=CASE WHEN $5='unknown' THEN property_type ELSE $5 END,owner_class=CASE WHEN $6='unknown' THEN owner_class ELSE $6 END,monthly_rent_chf=COALESCE($7,monthly_rent_chf),rooms=COALESCE($11,rooms),price_period=CASE WHEN $8='unknown' THEN price_period ELSE $8 END,availability_state=CASE WHEN $9='unknown' THEN availability_state ELSE $9 END,qualification_state=CASE WHEN $10='rejected' THEN $10 WHEN qualification_state IN ('qualified','qualified_candidate') THEN qualification_state ELSE $10 END,updated_at=now() WHERE id=$1 RETURNING id",
              [existingListing.rows[0].id,dedupKey,category,candidate.localityId,candidate.propertyType,candidate.ownerClass,monthlyRent,candidate.pricePeriod,availabilityState,qualification,candidate.rooms],
            )
            : await pool.query(
              "INSERT INTO immogr_listings (canonical_url,category,locality_id,property_type,owner_class,monthly_rent_chf,price_period,qualification_state,dedup_key,last_checked_at,availability_state,first_seen_at,last_seen_at,rooms) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,now(),$10,now(),now(),$11) ON CONFLICT (canonical_url) DO UPDATE SET last_seen_at=now(),last_checked_at=now(),dedup_key=COALESCE(EXCLUDED.dedup_key,immogr_listings.dedup_key),category=EXCLUDED.category,locality_id=COALESCE(EXCLUDED.locality_id,immogr_listings.locality_id),property_type=CASE WHEN EXCLUDED.property_type='unknown' THEN immogr_listings.property_type ELSE EXCLUDED.property_type END,owner_class=CASE WHEN EXCLUDED.owner_class='unknown' THEN immogr_listings.owner_class ELSE EXCLUDED.owner_class END,monthly_rent_chf=COALESCE(EXCLUDED.monthly_rent_chf,immogr_listings.monthly_rent_chf),rooms=COALESCE(EXCLUDED.rooms,immogr_listings.rooms),price_period=CASE WHEN EXCLUDED.price_period='unknown' THEN immogr_listings.price_period ELSE EXCLUDED.price_period END,availability_state=CASE WHEN EXCLUDED.availability_state='unknown' THEN immogr_listings.availability_state ELSE EXCLUDED.availability_state END,qualification_state=CASE WHEN EXCLUDED.qualification_state='rejected' THEN EXCLUDED.qualification_state WHEN immogr_listings.qualification_state IN ('qualified','qualified_candidate') THEN immogr_listings.qualification_state ELSE EXCLUDED.qualification_state END,updated_at=now() RETURNING id",
              [candidate.url,category,candidate.localityId,candidate.propertyType,candidate.ownerClass,monthlyRent,candidate.pricePeriod,qualification,dedupKey,availabilityState,candidate.rooms],
            );
          const deduplicated = Boolean(existingListing.rows.length && existingListing.rows[0].canonical_url !== candidate.url);
          for (const evidence of candidate.evidence) {
            if(Date.now()>=requestDeadlineAt||acquisitionAbortController.signal.aborted)break;
            const value = (candidate as any)[evidence.field];
            if (value === null || value === undefined || value === '') continue;
            await pool.query(
              "INSERT INTO immogr_evidence (listing_id,source_page_id,field_name,field_value,quote,source_url,page_block,extraction_method,confidence) VALUES ($1,$2,$3,$4,$5,$6,'primary_listing',$8,$7)",
              [saved.rows[0].id, sourcePage.rows[0].id, evidence.field, String(value).slice(0,500), evidence.quote, page.finalUrl, candidate.confidence === 'high' ? 0.9 : candidate.confidence === 'medium' ? 0.65 : 0.4, candidate.extractionMethod || 'llm_interpretation'],
            );
          }
          await pool.query("UPDATE immogr_listings SET published_at=COALESCE($2::timestamptz,published_at),listing_title=COALESCE(NULLIF($3,''),listing_title) WHERE id=$1",[saved.rows[0].id,publishedAt,String(candidate.title || '').slice(0,180)]);
          candidates.push({ ...candidate, publishedAt, sourceId: source.id, sourceName: source.name, sourcePageId: sourcePage.rows[0].id, listingId: saved.rows[0].id, model: modelUsed, deduplicated, lastCheckedAt: new Date().toISOString(), availabilityState, freshness: 'fresh' });
          await emitRunEvent(deduplicated ? 'listing_merged' : 'listing_saved',{sourceId:source.id,localityId:candidate.localityId,qualification,priceAmount:candidate.priceAmount,currency:candidate.currency,pricePeriod:candidate.pricePeriod,evidenceCount:candidate.evidence.length,extractionMethod:candidate.extractionMethod||'llm_interpretation',deduplicated,availabilityState},saved.rows[0].id);
        }
        pageResults.push({ url: lead.url, finalUrl: page.finalUrl, status: 'analyzed', title: parsedPage.title, pageType: analysis.pageType, candidateCount: analysis.candidates.length, rejectedCandidateCount: analysis.rejectedCandidateCount });
      }
    };
    await Promise.all(Array.from({ length: Math.min(3, Math.max(1, leads.length)) }, () => worker()));
    for(const lead of leads)if(!pageResults.some((item)=>item.url===lead.url))pageResults.push({url:lead.url,status:'timeout',reason:'search_deadline'});
    const fetchedCount = pageResults.filter((item) => ['analyzed','retrieved_unparsed','catalog_expanded','catalog_without_detail_links'].includes(item.status)).length;
    const failedCount = pageResults.filter((item) => item.status === 'failed').length;
    const timedOutCount = pageResults.filter((item) => item.status === 'timeout').length;
    const finalStatus = timedOutCount > 0 || failedCount > 0 ? (fetchedCount > 0 || timedOutCount > 0 ? 'partial' : 'failed') : 'succeeded';
    const verifiedDetailPages=pageResults.filter((item:any)=>item.status==='analyzed'&&item.pageType==='listing_detail').length;
    const qualifiedListings=candidates.filter((item:any)=>item.qualification==='qualified_candidate').length;
    await pool.query("UPDATE immogr_runs SET status=$2,finished_at=now(),counters=$3::jsonb WHERE id=$1", [runId, finalStatus, JSON.stringify({ discovered: discoveryLeadCount + detailLinksDiscovered, freshLinks: discoveryLeadCount + detailLinksDiscovered, historicalDiscoveryRowsLoaded:0, discoverySaved: discoverySavedCount, detailLinksDiscovered, staleRechecks: staleRecheckCount, attempted: leads.length, fetched: fetchedCount, fetchedPages:fetchedCount, verifiedDetailPages, failed: failedCount, timedOut:timedOutCount, publicIndexOnly: publicIndexOnlyCount, analyzed: pageResults.filter((item) => item.status === 'analyzed').length, candidates: candidates.length, qualifiedListings })]);
    await emitRunEvent(finalStatus === 'failed' ? 'run_failed' : 'run_completed',{status:finalStatus,discovered:discoveryLeadCount + detailLinksDiscovered,detailLinksDiscovered,staleRechecks:staleRecheckCount,attempted:leads.length,fetched:fetchedCount,failed:failedCount,timedOut:timedOutCount,publicIndexOnly:publicIndexOnlyCount,candidateCount:candidates.length});
    void recordApplicationLog({ level: finalStatus === 'failed' ? 'error' : 'info', component: 'immogr', event: 'search_pipeline_completed', message: 'ImmoGR discovery, acquisition and extraction pipeline completed', details: { runId, status: finalStatus, discovered: discoveryLeadCount + detailLinksDiscovered, detailLinksDiscovered, staleRechecks: staleRecheckCount, attempted: leads.length, fetched: fetchedCount, failed: failedCount, timedOut:timedOutCount, candidates: candidates.length, durationMs: Date.now() - startedAt.getTime() } }).catch(() => {});
    deadlinePartialPayload={success:finalStatus!=='failed',runId,status:finalStatus,discovered:discoveryLeadCount+detailLinksDiscovered,freshLinks:discoveryLeadCount+detailLinksDiscovered,historicalDiscoveryRowsLoaded:0,detailLinksDiscovered,staleRechecks:staleRecheckCount,attempted:leads.length,fetched:fetchedCount,fetchedPages:fetchedCount,verifiedDetailPages,failed:failedCount,publicIndexOnly:publicIndexOnlyCount,candidateCount:candidates.length,qualifiedListings,discoverySaved:discoverySavedCount,candidates,pages:pageResults,generatedAt:new Date().toISOString()};
    if(res.headersSent)return;
    return res.json({ success: finalStatus !== 'failed', runId, status: finalStatus, discovered: discoveryLeadCount + detailLinksDiscovered, freshLinks:discoveryLeadCount+detailLinksDiscovered, historicalDiscoveryRowsLoaded:0, detailLinksDiscovered, staleRechecks: staleRecheckCount, attempted: leads.length, fetched: fetchedCount, fetchedPages:fetchedCount, verifiedDetailPages, failed: failedCount, timedOut:timedOutCount, publicIndexOnly: publicIndexOnlyCount, candidateCount: candidates.length, qualifiedListings, discoverySaved: discoverySavedCount, candidates, pages: pageResults, generatedAt: new Date().toISOString() });
    } catch (error) {
      if (runId && pool) {
        try {
          await pool.query("UPDATE immogr_runs SET status='failed',finished_at=now(),error_code='pipeline_exception' WHERE id=$1 AND status='running'", [runId]);
          await emitRunEvent('run_failed',{reason:'pipeline_exception'});
        } catch { /* preserve the original pipeline error */ }
      }
      console.error('[ImmoGR] search pipeline failed', runId || 'before_run_creation', String((error as Error)?.message || error).slice(0,240));
      if(!res.headersSent)return res.status(500).json({ success: false, code: 'SEARCH_PIPELINE_FAILED', runId, error: 'ImmoGR search pipeline failed. Inspect run history and application diagnostics.' });
      return;
    } finally { clearTimeout(hardDeadlineTimer); acquisitionAbortController.abort(); }
  });


  // Temporary owner-token pilot: four localities × four selected sources, sequentially.
  // It uses search-engine grounding only; it never fetches source listing pages.
  if (dependencies.pilotEnabled) {
    app.post('/api/immogr/pilot', async (req, res) => {
      const localityIds = Array.isArray(req.body?.localityIds) ? req.body.localityIds : [];
      const sourceIds = Array.isArray(req.body?.sourceIds) ? req.body.sourceIds : [];
      if (localityIds.length !== 4 || new Set(localityIds).size !== 4 || sourceIds.length !== 4 || new Set(sourceIds).size !== 4) {
        return res.status(400).json({ success: false, code: 'INVALID_PILOT_SCOPE', error: 'Pilot requires exactly four distinct localityIds and four distinct sourceIds.' });
      }
      const localities = localityIds.map((id: unknown) => IMMOGR_LOCALITIES.find((item) => item.id === String(id)));
      if (localities.some((item: any) => !item)) {
        return res.status(400).json({ success: false, code: 'INVALID_PILOT_SCOPE', error: 'One or more localities are outside the owner-defined ImmoGR list.' });
      }
      const scope = resolveDiscoverySourceScope(sourceIds, sourceRegistry.sources);
      if ('error' in scope || scope.sources.length !== 4) {
        return res.status(400).json({ success: false, code: 'INVALID_PILOT_SCOPE', error: 'Selected sources are invalid.' });
      }
      const results: any[] = [];
      for (const locality of localities as NonNullable<typeof localities[number]>[]) {
        const mockRes: any = {
          statusCode: 200,
          payload: null,
          status(code: number) { this.statusCode = code; return this; },
          json(payload: unknown) { this.payload = payload; return this; },
        };
        try {
          await discoveryHandler({ body: { locality: locality.name, groupMode: 'both', category: 'direct_rental', sourceIds } }, mockRes);
          results.push({ localityId: locality.id, locality: locality.name, httpStatus: mockRes.statusCode, result: mockRes.payload });
        } catch (error) {
          results.push({ localityId: locality.id, locality: locality.name, httpStatus: 502, result: { success: false, code: 'PILOT_DISCOVERY_ERROR', error: String((error as Error)?.message || error).slice(0, 240) } });
        }
      }
      const leadCount = results.reduce((total, item) => total + (Array.isArray(item.result?.leads) ? item.result.leads.length : 0), 0);
      console.info('[ImmoGR] pilot completed', { localityCount: results.length, sourceCount: sourceIds.length, leadCount });
      return res.json({
        success: true, status: 'pilot_completed', generatedAt: new Date().toISOString(),
        scope: { localityIds, sourceIds, category: 'direct_rental', requests: results.length },
        summary: { leadCount, successfulLocalities: results.filter((item) => item.result?.success).length, failedLocalities: results.filter((item) => !item.result?.success).length },
        results,
        pageAcquisitionPerformed: false, listingAdmissionEnabled: false,
        disclaimer: 'Search-engine candidate URLs only. No source listing pages were fetched, parsed, or stored; all leads remain unverified and require manual review.',
      });
    });
  }
  return runScheduledSourceMonitorTick;
}