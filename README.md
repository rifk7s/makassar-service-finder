<div align="center">

# Makassar Service Finder

Find the right public service in Makassar: where to go, what to bring, and whether you need an account.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Drizzle](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle&logoColor=black)](https://orm.drizzle.team)
[![Neon](https://img.shields.io/badge/Neon-Postgres-00E599?logo=postgresql&logoColor=white)](https://neon.tech)
[![Vercel](https://img.shields.io/badge/Vercel-deployed-000000?logo=vercel&logoColor=white)](https://makassar-service-finder.vercel.app)
[![Vitest](https://img.shields.io/badge/Vitest-tested-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)

<a href="https://makassar-service-finder.vercel.app"><b>Live site</b></a> ·
<a href="docs/PRD.md"><b>PRD</b></a> ·
<a href="docs/DoR-DoD.md"><b>DoR / DoD</b></a>

</div>

> [!IMPORTANT]
> Staging for the AFL3 course only. This deployment is taken down and the repository is set to private once AFL3 grades are released.

## What it is

Makassar Service Finder lets a citizen type a need in plain words (for example "ktp" or "akta lahir") and get one page that says which system or office to use, what to bring, whether an account is needed, and when the office is open. It points to the right system and does not replace Lontara+ or any agency system.

<table>
  <tr>
    <th>Service</th>
    <th>Example search</th>
  </tr>
  <tr>
    <td>KTP</td>
    <td><kbd>ktp</kbd></td>
  </tr>
  <tr>
    <td>Akta kelahiran</td>
    <td><kbd>akta lahir</kbd></td>
  </tr>
  <tr>
    <td>Pengaduan</td>
    <td><kbd>lapor</kbd></td>
  </tr>
  <tr>
    <td>Daftar sekolah (SD/SMP)</td>
    <td><kbd>daftar sekolah</kbd></td>
  </tr>
</table>

> [!NOTE]
> There is no login. The finder collects no personal data.

<table>
  <tr>
    <td><b>Live link</b></td>
    <td><a href="https://makassar-service-finder.vercel.app">makassar-service-finder.vercel.app</a></td>
  </tr>
  <tr>
    <td><b>Work tracker</b></td>
    <td>Jira space MKS (team access only)</td>
  </tr>
  <tr>
    <td><b>Requirements</b></td>
    <td><a href="docs/PRD.md">docs/PRD.md</a></td>
  </tr>
  <tr>
    <td><b>Definition of Ready / Done</b></td>
    <td><a href="docs/DoR-DoD.md">docs/DoR-DoD.md</a></td>
  </tr>
</table>

## Demo

Desktop at 1440 px on a preview deployment. The two searches are recorded with a slow network so the loading states are visible.

**Home**

<img width="960" alt="Home page with the search box, the service cards and the Cara pakai block" src="https://github.com/user-attachments/assets/cd3edca6-432e-42ca-abd0-c4ec7eee28f1" />

**Search "ktp"** (the button shows a spinner, then the result)

<img width="960" alt="Searching ktp, the Cari button shows a spinner, then the KTP result appears" src="https://github.com/user-attachments/assets/c44d49d9-c08d-45da-9b63-bded206eb45d" />

**Search "sigma"** (a skeleton, then the no-result list)

<img width="960" alt="Searching sigma, a loading skeleton, then Layanan tidak ditemukan with all services" src="https://github.com/user-attachments/assets/03db1b1e-a16d-4189-9b04-23e1d2fee35e" />

**KTP service page**

<img width="960" alt="KTP service page with how to apply, documents, account and office with opening hours" src="https://github.com/user-attachments/assets/bde9ef53-e58d-4dd3-ba58-b544726e0c3f" />

## Run locally

<table>
  <tr>
    <th>Step</th>
    <th>Command</th>
  </tr>
  <tr>
    <td>1. Install packages</td>
    <td><kbd>npm i</kbd></td>
  </tr>
  <tr>
    <td>2. Create <code>.env</code> in the project root</td>
    <td><kbd>DATABASE_URL=your-neon-connection-string</kbd></td>
  </tr>
  <tr>
    <td>3. Push the schema to the database</td>
    <td><kbd>npm run db:push</kbd></td>
  </tr>
  <tr>
    <td>4. Start the dev server</td>
    <td><kbd>npm run dev</kbd></td>
  </tr>
</table>

Then open http://localhost:3000.

> [!TIP]
> Never commit `.env`. It is already in `.gitignore`, and CI runs a secret scan on every PR.

## Test

Run <kbd>npm test</kbd> to run the Vitest suite. Every logic function (search, filters) needs a test.

## Branch and PR rules

<table>
  <tr>
    <td><b>Branch</b></td>
    <td>One Jira issue per branch, named with its key, e.g. <code>MKS-6-search-bar</code></td>
  </tr>
  <tr>
    <td><b>Commit</b></td>
    <td>Starts with the key, e.g. <code>MKS-6 add search bar</code></td>
  </tr>
  <tr>
    <td><b>PR title</b></td>
    <td>Starts with the key, e.g. <code>MKS-6 Add search bar</code></td>
  </tr>
  <tr>
    <td><b>Merge</b></td>
    <td>Squash merge into <code>main</code> after 1 approval</td>
  </tr>
  <tr>
    <td><b>Required checks</b></td>
    <td>CI <code>test</code> and <code>secret-scan</code> must pass</td>
  </tr>
</table>

> [!IMPORTANT]
> Only `main` deploys to the live site. Keep PRs small: one story, one PR.
