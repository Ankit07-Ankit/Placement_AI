# PlacementAI v27

Academic learning and civilian career preparation project.

## Source code

The complete sanitized source release is included in [PlacementAI_v27_GitHub_Source.zip](./PlacementAI_v27_GitHub_Source.zip). Extract it to access the application, backend adapters, academic datasets, tests, and deployment files. Production secrets and personal data are excluded.

## Local guest preview

Use Node.js 24 or a compatible release (22.13+). Extract the archive, open the `PlacementAI` directory, then run:

```sh
npm ci
npm test
npm run preview:guest
```

Open `http://127.0.0.1:4173`. This preview works without production model or account credentials. It is not the hosted authentication or cloud generative AI service.

The archive contains the full project README and additional deployment information. Independent AI validation and production provider configuration require separate authorization and testing.
