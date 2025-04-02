## Things to remember

- staticwebapp.config.json: Only one wildcrad is allowed in the routes
- Deploying to azure: Use the advanced deployment

  - Set the resource group
  - Use `output_location: "dist/<app-name>/browser"`. The /browser is not added by default.
  - import `imports: [RouterLink, RouterOutlet],` to make `<a routerlink="/foo">` foo</a> clickable.
  - escape characters when overwriting secrets in yml

- [ ] todo: Refactor banner to be more reusable
